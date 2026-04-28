# H3C M50 API

这个项目把 H3C M50 的网页登录流程封装成一个本地 API，凭据从环境变量读取。

## 页面分析

- 登录页实际地址会落到 `/userLogin.asp`。
- 用户名输入框是只读的，默认值是 `admin`。
- 表单提交目标是当前页，字段包括 `account`、`password`、`vldcode`、`save2Cookie`。
- 登录成功后，页面不是服务端直接 302 跳转，而是返回一段脚本：先把 `sessionid` 写入 `JSESSIONID` cookie，再跳转到 `/home.asp`。
- 当前设备返回的页面里 `vld_display_user=0`，说明默认不要求验证码。
- 页面编码是 `gb2312`，服务端读取时需要按该编码解码，否则中文会乱码。

## 环境变量

复制 `.env.example` 为 `.env`，至少配置下面这些值：

```env
PORT=3000
M50_BASE_URL=http://192.168.0.8
M50_USERNAME=admin
M50_PASSWORD=your_password
M50_TIMEOUT_MS=10000
```

## 启动

```bash
npm install
npm start
```

## 接口

### `GET /api/health`

返回服务存活状态。

### `GET /api/m50/login-analysis`

抓取并分析登录页，返回标题、表单、链接、框架和文本预览。

### `POST /api/m50/page`

登录后抓取一个受保护页面，默认是 `/home.asp`。

请求体：

```json
{
  "path": "/home.asp",
  "includeHtml": false
}
```

示例：

```bash
curl -X POST http://localhost:3000/api/m50/page \
  -H "Content-Type: application/json" \
  -d "{\"path\":\"/home.asp\",\"includeHtml\":false}"
```

响应会包含两部分：

- `login`: 登录阶段的结果摘要。
- `page`: 目标页面的标题、表单、链接、框架、文本预览，以及可选的原始 HTML。

### `GET /api/m50/aps`

读取在线 AP 列表和状态，当前已验证字段包括：

- `model`
- `ipAddress`
- `apVersion`
- `macAddress`
- `status`
- `templateName`
- `channel24G`
- `channel5G`
- `clientCount`
- `remark`

### `GET /api/m50/clients`

读取无线客户端列表和状态，当前已验证字段包括：

- `macAddress`
- `ssid`
- `apMacAddress`
- `signalStrength`
- `txRate`
- `rxRate`
- `connectedDuration`
- `remark`

## 说明

如果后续你已经确定要抽取哪几个业务字段，可以直接在 `src/m50Client.js` 里把 `analyzeHtml` 改成针对目标页面的结构化解析。