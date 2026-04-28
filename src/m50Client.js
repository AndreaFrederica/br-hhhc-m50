const axios = require("axios");
const cheerio = require("cheerio");
const iconv = require("iconv-lite");

class M50Error extends Error {
  constructor(message, statusCode = 500, details = undefined) {
    super(message);
    this.name = "M50Error";
    this.statusCode = statusCode;
    this.details = details;
  }
}

function ensureLeadingSlash(value) {
  if (!value) {
    return "/home.asp";
  }

  return value.startsWith("/") ? value : `/${value}`;
}

function decodeBody(data) {
  if (typeof data === "string") {
    return data;
  }

  return iconv.decode(Buffer.from(data), "gb2312");
}

function extractScriptVar(html, name) {
  const match = html.match(new RegExp(`var\\s+${name}\\s*=\\s*\"([^\"]*)\"`, "i"));
  return match ? match[1] : "";
}

function extractMessage(html) {
  const scriptMessage = extractScriptVar(html, "messages").trim();
  if (scriptMessage) {
    return scriptMessage;
  }

  const $ = cheerio.load(html, { decodeEntities: false });
  return $("#messages").text().trim();
}

function isLoginPageAnalysis(page) {
  return page.title === "M50系统管理" && page.forms.some((form) =>
    form.inputs.some((input) => input.name === "password")
  );
}

function extractJsArrayStrings(html, arrayName) {
  const declarationMatch = html.match(new RegExp(`var\\s+${arrayName}\\s*=\\s*new\\s+Array\\s*\\(`, "i"));
  if (!declarationMatch || declarationMatch.index == null) {
    return [];
  }

  const startIndex = declarationMatch.index + declarationMatch[0].length;
  let currentIndex = startIndex;
  let depth = 1;
  let quoteChar = null;
  let isEscaped = false;

  while (currentIndex < html.length && depth > 0) {
    const currentChar = html[currentIndex];

    if (quoteChar) {
      if (isEscaped) {
        isEscaped = false;
      } else if (currentChar === "\\") {
        isEscaped = true;
      } else if (currentChar === quoteChar) {
        quoteChar = null;
      }

      currentIndex += 1;
      continue;
    }

    if (currentChar === '"' || currentChar === "'") {
      quoteChar = currentChar;
    } else if (currentChar === "(") {
      depth += 1;
    } else if (currentChar === ")") {
      depth -= 1;
    }

    currentIndex += 1;
  }

  if (depth !== 0) {
    return [];
  }

  const arrayBody = html.slice(startIndex, currentIndex - 1);

  const items = [];
  const valueRegex = /"([^"\\]*(?:\\.[^"\\]*)*)"|'([^'\\]*(?:\\.[^'\\]*)*)'/g;
  let valueMatch;

  while ((valueMatch = valueRegex.exec(arrayBody)) !== null) {
    items.push((valueMatch[1] ?? valueMatch[2] ?? "").replace(/\\'/g, "'").replace(/\\"/g, '"'));
  }

  return items;
}

function toNullableNumber(value) {
  if (value === "" || value == null) {
    return null;
  }

  const parsed = Number(value);
  return Number.isNaN(parsed) ? null : parsed;
}

function analyzeHtml(html, pageUrl) {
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

  const links = $("a[href]")
    .map((_, link) => {
      const linkNode = $(link);
      return {
        href: linkNode.attr("href") || "",
        text: linkNode.text().replace(/\s+/g, " ").trim(),
      };
    })
    .get()
    .slice(0, 50);

  const frames = $("frame, iframe")
    .map((_, frame) => {
      const frameNode = $(frame);
      return {
        name: frameNode.attr("name") || "",
        src: frameNode.attr("src") || "",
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
    title: $("title").text().trim(),
    forms,
    links,
    frames,
    textPreview,
  };
}

function parseLoginPage(html, pageUrl) {
  const $ = cheerio.load(html, { decodeEntities: false });
  const account = $("input[name='account']").attr("value") || "admin";
  const vldDisplayUser = extractScriptVar(html, "vld_display_user");
  const vldDisableFlag = extractScriptVar(html, "vld_disable_flag");
  const sessionId = extractScriptVar(html, "sessionid");
  const initialSessionId = extractScriptVar(html, "initid");

  return {
    ...analyzeHtml(html, pageUrl),
    account,
    message: extractMessage(html),
    captchaRequired: vldDisplayUser === "1" && vldDisableFlag === "0",
    sessionId,
    initialSessionId,
    sessionEstablished: Boolean(sessionId) && sessionId !== initialSessionId,
  };
}

function sanitizeBaseUrl(baseUrl) {
  return (baseUrl || "").replace(/\/+$/, "");
}

class M50Client {
  constructor({ baseUrl, username, password, timeoutMs = 10000 }) {
    this.baseUrl = sanitizeBaseUrl(baseUrl);
    this.username = username;
    this.password = password;
    this.cookies = new Map();
    this.http = axios.create({
      baseURL: this.baseUrl,
      timeout: timeoutMs,
      maxRedirects: 5,
      responseType: "arraybuffer",
      validateStatus: (status) => status >= 200 && status < 400,
    });
  }

  setCookie(name, value) {
    this.cookies.set(name, value);
  }

  clearCookies() {
    this.cookies.clear();
  }

  hasSessionCookie() {
    return this.cookies.has("JSESSIONID");
  }

  updateCookies(setCookieHeaders) {
    const cookieHeaders = Array.isArray(setCookieHeaders)
      ? setCookieHeaders
      : setCookieHeaders
        ? [setCookieHeaders]
        : [];

    for (const header of cookieHeaders) {
      const firstPart = header.split(";")[0];
      const separatorIndex = firstPart.indexOf("=");

      if (separatorIndex <= 0) {
        continue;
      }

      const name = firstPart.slice(0, separatorIndex).trim();
      const value = firstPart.slice(separatorIndex + 1).trim();
      this.setCookie(name, value);
    }
  }

  buildCookieHeader() {
    return Array.from(this.cookies.entries())
      .map(([name, value]) => `${name}=${value}`)
      .join("; ");
  }

  async request(config) {
    const headers = {
      ...(config.headers || {}),
    };

    const cookieHeader = this.buildCookieHeader();
    if (cookieHeader) {
      headers.Cookie = cookieHeader;
    }

    const response = await this.http.request({
      ...config,
      headers,
    });

    this.updateCookies(response.headers["set-cookie"]);
    return response;
  }

  getResponseUrl(response, fallbackPath) {
    return response.request?.res?.responseUrl || new URL(fallbackPath, `${this.baseUrl}/`).toString();
  }

  async fetchLoginAnalysis() {
    const response = await this.request({
      method: "get",
      url: "/userLogin.asp",
    });

    const html = decodeBody(response.data);
    return parseLoginPage(html, this.getResponseUrl(response, "/userLogin.asp"));
  }

  async login() {
    if (!this.password) {
      throw new M50Error("请先在 .env 中配置 M50_PASSWORD", 500);
    }

    const loginPage = await this.fetchLoginAnalysis();
    if (loginPage.captchaRequired) {
      throw new M50Error("当前设备启用了验证码，现有接口未实现验证码会话流", 400, {
        login: loginPage,
      });
    }

    const formData = new URLSearchParams();
    formData.set("save2Cookie", "");
    formData.set("account", this.username || loginPage.account || "admin");
    formData.set("password", this.password);
    formData.set("vldcode", "");

    const response = await this.request({
      method: "post",
      url: "/userLogin.asp",
      data: formData.toString(),
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Referer: `${this.baseUrl}/userLogin.asp`,
      },
    });

    const html = decodeBody(response.data);
    const result = parseLoginPage(html, this.getResponseUrl(response, "/userLogin.asp"));

    if (!result.sessionEstablished) {
      throw new M50Error(result.message || "M50 登录失败", 401, {
        login: result,
      });
    }

    // 登录成功后页面用前端脚本补 JSESSIONID，这里在服务端显式补齐。
    this.setCookie("JSESSIONID", result.sessionId);

    return {
      account: result.account,
      captchaRequired: result.captchaRequired,
      sessionEstablished: result.sessionEstablished,
      loginUrl: result.url,
    };
  }

  async ensureAuthenticated(forceRefresh = false) {
    if (forceRefresh) {
      this.clearCookies();
    }

    if (this.hasSessionCookie()) {
      return {
        reusedSession: true,
      };
    }

    return this.login();
  }

  async fetchProtectedHtml(path = "/home.asp", forceRefresh = false) {
    const targetPath = ensureLeadingSlash(path);
    const login = await this.ensureAuthenticated(forceRefresh);
    const response = await this.request({
      method: "get",
      url: targetPath,
      headers: {
        Referer: `${this.baseUrl}/userLogin.asp`,
      },
    });

    const html = decodeBody(response.data);
    const page = analyzeHtml(html, this.getResponseUrl(response, targetPath));

    if (targetPath !== "/userLogin.asp" && isLoginPageAnalysis(page)) {
      if (!forceRefresh) {
        return this.fetchProtectedHtml(targetPath, true);
      }

      throw new M50Error("访问目标页面时仍然返回登录页，认证可能未生效", 502, {
        login,
        page,
      });
    }

    return {
      login,
      page,
      html,
    };
  }

  async fetchPage(path = "/home.asp") {
    return this.fetchProtectedHtml(path);
  }

  parseApOnlineListHtml(html) {
    const entries = extractJsArrayStrings(html, "ap_online_info_list");

    const items = entries.filter((entry) => entry.split(";").length >= 16).map((entry) => {
      const fields = entry.split(";");

      return {
        sequence: toNullableNumber(fields[0]),
        ipAddress: fields[1] || "",
        serialNumber: fields[2] || "",
        macAddress: (fields[3] || "").toUpperCase(),
        status: fields[4] || "",
        isOnline: (fields[4] || "") !== "离线",
        templateName: fields[5] || "",
        channel24G: toNullableNumber(fields[6]),
        clientCount: toNullableNumber(fields[7]) ?? 0,
        remark: fields[8] || "",
        radioBandCount: toNullableNumber(fields[9]),
        hardwareCode: fields[10] || "",
        channel5G: toNullableNumber(fields[11]),
        apVersion: fields[12] || "",
        configStateCode: toNullableNumber(fields[13]),
        uplinkMode: fields[14] || "",
        model: fields[15] || "",
        raw: fields,
      };
    });

    return {
      summary: {
        total: items.length,
        online: items.filter((item) => item.isOnline).length,
        offline: items.filter((item) => !item.isOnline).length,
      },
      items,
    };
  }

  parseWirelessClientListHtml(html) {
    const entries = extractJsArrayStrings(html, "ap_client_list");

    const items = entries.filter((entry) => entry.split(";").length >= 12).map((entry) => {
      const fields = entry.split(";");
      return {
        sequence: (toNullableNumber(fields[0]) ?? 0) + 1,
        macAddress: (fields[1] || "").toUpperCase(),
        ssid: fields[2] || "",
        apMacAddress: (fields[3] || "").toUpperCase(),
        connectedFlag: fields[4] || "",
        signalStrength: fields[5] || "",
        channel: toNullableNumber(fields[6]),
        bandwidthMode: fields[7] || "",
        txRate: fields[8] || "",
        rxRate: fields[9] || "",
        connectedDuration: fields[10] || "",
        remark: fields[11] || "",
        ipAddress: fields[12] || null,
        hostName: fields[13] || null,
        raw: fields,
      };
    });

    return {
      summary: {
        total: items.length,
      },
      items,
    };
  }

  async fetchApOnlineList() {
    const result = await this.fetchProtectedHtml("/ap_online_list.asp");
    const parsed = this.parseApOnlineListHtml(result.html);

    return {
      source: {
        page: "/ap_online_list.asp",
      },
      summary: parsed.summary,
      items: parsed.items,
    };
  }

  async fetchWirelessClientList() {
    const result = await this.fetchProtectedHtml("/wlan_ac_client_list.asp");
    const parsed = this.parseWirelessClientListHtml(result.html);

    return {
      source: {
        page: "/wlan_ac_client_list.asp",
      },
      summary: parsed.summary,
      items: parsed.items,
    };
  }
}

module.exports = {
  M50Client,
  M50Error,
};