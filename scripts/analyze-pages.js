require("dotenv").config();

const fs = require("fs/promises");
const path = require("path");
const cheerio = require("cheerio");
const iconv = require("iconv-lite");

const { M50Client } = require("../src/m50Client");

const MAX_PAGES = Number(process.env.M50_ANALYSIS_MAX_PAGES || 80);
const BASE_URL = (process.env.M50_BASE_URL || "http://192.168.0.8").replace(/\/+$/, "");

function unique(values) {
  return Array.from(new Set(values));
}

function normalizePath(rawValue) {
  if (!rawValue) {
    return null;
  }

  let value = String(rawValue).trim();
  if (!value || /^(javascript:|mailto:|#)/i.test(value)) {
    return null;
  }

  if (/^https?:/i.test(value)) {
    const url = new URL(value);
    value = `${url.pathname}${url.search}`;
  }

  if (!/\.asp(\?|$)/i.test(value)) {
    return null;
  }

  if (!value.startsWith("/")) {
    value = `/${value}`;
  }

  return value.replace(/\/+/g, "/");
}

function extractAspReferences(html) {
  const rawMatches = html.match(/[A-Za-z0-9_./?-]+\.asp(?:\?[A-Za-z0-9_=&%-]+)?/gi) || [];
  return unique(
    rawMatches
      .map((item) => normalizePath(item))
      .filter(Boolean)
  ).sort();
}

function extractGoformReferences(html) {
  const matches = html.match(/\/goform\/[A-Za-z0-9_?=&%-]+/gi) || [];
  return unique(matches).sort();
}

function extractMenuTargetsFromScript(scriptText) {
  const targets = [];
  const arrayRegex = /var\s+(arr[A-Za-z0-9_]+)\s*=\s*new\s+Array\(([^;]*)\);/g;
  let arrayMatch;

  while ((arrayMatch = arrayRegex.exec(scriptText)) !== null) {
    const values = [];
    const valueRegex = /"([^"]*)"|'([^']*)'/g;
    let valueMatch;

    while ((valueMatch = valueRegex.exec(arrayMatch[2])) !== null) {
      values.push(valueMatch[1] ?? valueMatch[2] ?? "");
    }

    for (let index = 1; index < values.length; index += 2) {
      const normalized = normalizePath(values[index]);
      if (normalized) {
        targets.push(normalized);
      }
    }
  }

  return unique(targets).sort();
}

function analyzePage(html, pageUrl) {
  const $ = cheerio.load(html, { decodeEntities: false });

  const forms = $("form")
    .map((_, form) => {
      const formNode = $(form);
      return {
        action: formNode.attr("action") || "",
        method: (formNode.attr("method") || "get").toLowerCase(),
        name: formNode.attr("name") || "",
        inputs: formNode
          .find("input, select, textarea, button")
          .map((__, input) => {
            const inputNode = $(input);
            return {
              tag: input.tagName,
              name: inputNode.attr("name") || "",
              type: inputNode.attr("type") || "",
              value: inputNode.attr("value") || "",
            };
          })
          .get(),
      };
    })
    .get();

  const frames = $("frame, iframe")
    .map((_, frame) => {
      const frameNode = $(frame);
      return {
        name: frameNode.attr("name") || "",
        src: normalizePath(frameNode.attr("src")) || frameNode.attr("src") || "",
      };
    })
    .get();

  const links = $("a[href]")
    .map((_, link) => {
      const linkNode = $(link);
      return {
        href: linkNode.attr("href") || "",
        text: linkNode.text().replace(/\s+/g, " ").trim(),
      };
    })
    .get();

  const textPreview = $("body")
    .text()
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 600);

  return {
    url: pageUrl,
    title: $("title").text().replace(/\s+/g, " ").trim(),
    forms,
    frames,
    links,
    aspReferences: extractAspReferences(html),
    goformReferences: extractGoformReferences(html),
    textPreview,
  };
}

function makePageSummary(page) {
  if (page.error) {
    return [`## ${page.path}`, "", `- error: ${page.error}`, ""];
  }

  const lines = [
    `## ${page.path}`,
    "",
    `- title: ${page.title || "(empty)"}`,
    `- frames: ${page.frames.length}`,
    `- forms: ${page.forms.length}`,
    `- links: ${page.links.length}`,
    `- asp refs: ${page.aspReferences.length}`,
    `- goform refs: ${page.goformReferences.length}`,
  ];

  if (page.frames.length > 0) {
    lines.push(`- frame srcs: ${page.frames.map((frame) => frame.src || "(empty)").join(", ")}`);
  }

  if (page.forms.length > 0) {
    lines.push(`- form actions: ${page.forms.map((form) => form.action || "(empty)").join(", ")}`);
  }

  if (page.goformReferences.length > 0) {
    lines.push(`- goform refs: ${page.goformReferences.join(", ")}`);
  }

  lines.push(`- preview: ${page.textPreview || "(empty)"}`);
  lines.push("");

  return lines;
}

async function fetchHtml(client, requestPath) {
  const response = await client.request({
    method: "get",
    url: requestPath,
    headers: {
      Referer: `${BASE_URL}/userLogin.asp`,
    },
  });

  return iconv.decode(Buffer.from(response.data), "gb2312");
}

async function fetchMenuTargets(client) {
  const response = await client.request({
    method: "get",
    url: "/icg_navigatortab.js",
    headers: {
      Referer: `${BASE_URL}/menu_admin.asp`,
    },
  });

  const scriptText = iconv.decode(Buffer.from(response.data), "gb2312");
  return extractMenuTargetsFromScript(scriptText);
}

async function main() {
  const client = new M50Client({
    baseUrl: BASE_URL,
    username: process.env.M50_USERNAME || "admin",
    password: process.env.M50_PASSWORD || "",
    timeoutMs: Number(process.env.M50_TIMEOUT_MS || 10000),
  });

  const login = await client.login();
  const menuTargets = await fetchMenuTargets(client);
  const queue = unique([
    "/home.asp",
    "/menu_admin.asp",
    "/title.asp",
    "/bottom.asp",
    "/maintain_navigation.asp",
    ...menuTargets,
  ]);
  const queued = new Set(queue);
  const visited = new Set();
  const pages = [];

  while (queue.length > 0 && pages.length < MAX_PAGES) {
    const currentPath = normalizePath(queue.shift());
    if (!currentPath || visited.has(currentPath)) {
      continue;
    }

    visited.add(currentPath);

    try {
      const html = await fetchHtml(client, currentPath);
      const page = analyzePage(html, `${BASE_URL}${currentPath}`);
      pages.push({
        path: currentPath,
        ...page,
      });

      for (const reference of page.aspReferences) {
        if (!visited.has(reference) && !queued.has(reference) && reference !== "/userLogin.asp") {
          queue.push(reference);
          queued.add(reference);
        }
      }
    } catch (error) {
      pages.push({
        path: currentPath,
        error: error.message,
      });
    }
  }

  const output = {
    generatedAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    login,
    menuTargetCount: menuTargets.length,
    menuTargets,
    totalPages: pages.length,
    remainingQueue: queue,
    pages,
  };

  const analysisDir = path.join(__dirname, "..", "analysis");
  await fs.mkdir(analysisDir, { recursive: true });

  await fs.writeFile(
    path.join(analysisDir, "m50-pages.json"),
    JSON.stringify(output, null, 2),
    "utf8"
  );

  const markdownLines = [
    "# M50 页面分析结果",
    "",
    `- generatedAt: ${output.generatedAt}`,
    `- baseUrl: ${output.baseUrl}`,
    `- menuTargetCount: ${output.menuTargetCount}`,
    `- totalPages: ${output.totalPages}`,
    `- remainingQueue: ${output.remainingQueue.length}`,
    "",
  ];

  for (const page of pages) {
    markdownLines.push(...makePageSummary(page));
  }

  await fs.writeFile(
    path.join(analysisDir, "m50-pages.md"),
    `${markdownLines.join("\n")}\n`,
    "utf8"
  );

  console.log(JSON.stringify({
    generatedAt: output.generatedAt,
    menuTargetCount: output.menuTargetCount,
    totalPages: output.totalPages,
    remainingQueue: output.remainingQueue.length,
    outputFiles: [
      path.join("analysis", "m50-pages.json"),
      path.join("analysis", "m50-pages.md"),
    ],
  }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});