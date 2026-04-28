# M50 登录后页面分析

## 浏览器直接分析结论

- 登录后入口仍然是 `/home.asp`，它本身是一个 frameset 容器，不承载业务数据。
- 主界面由 4 个关键部分组成：
  - `title.asp`：顶部标题栏
  - `menu_admin.asp`：左侧导航树
  - `main_screen`：中间业务区
  - `bottom.asp`：底部版权栏
- 左侧导航树的真实页面映射不在 DOM 链接里，而在 `icg_navigatortab.js` 的 `arr*` 数组中。
- 通过浏览器运行态读取，当前设备一共暴露出 115 个菜单目标页面。
- `main_screen` 不是总是直接加载业务页。默认会先进入一个包装页：
  - `maintain_basic.asp?...&array=系统导航,maintain_navigation.asp&tabid=arrNavigation`
  - 这个包装页内部再放一个 `main_iframe_0`，真正内容页才是 `maintain_navigation.asp`
- 这意味着后续 API 不能只把 `home.asp` 当最终页面，而要区分三层：
  - 外层 frameset
  - 中间 tab 包装页
  - 最内层真实业务页

## 全量结果摘要

- 基于单一登录会话的扩展分析已经完成。
- 输出文件：
  - `analysis/m50-pages.json`
  - `analysis/m50-pages.md`
- 菜单目标页：115 个
- 实际抓取总页数：288 个
- 成功解析页面：262 个
- 含表单页面：241 个
- 含 frame/iframe 页面：118 个
- 含 `/goform` 接口引用页面：226 个

### 主要模块分布

- `maintain*`：23 页
- `ipqos*`：22 页
- `vpn*`：19 页
- `act*`：16 页
- `ap*`：14 页
- `acl*`：13 页
- `device*`：12 页
- `wlan*`：12 页
- `app*`：11 页
- `switch*`：11 页

### 结构性判断

- 这个管理后台不是“页面型站点”，而是“菜单脚本 + 包装页 + goform 接口”的混合结构。
- 多数配置页最终都会落到 `/goform/aspForm` 及其带 `type=` 参数的变体上。
- 很多列表页和配置页是成对出现的：
  - 一个外层 `.asp` 页面负责布局和表单
  - 一个 `*_list.asp`、`*_cfg.asp`、`*_background.asp` 或 iframe 页面负责真正列表或详情
- 少数页面返回 400，这通常说明它们依赖特定功能开关、设备模式、查询参数或上传上下文，不代表路径无效。

## 当前已确认的登录链路

- 登录入口会落到 `/userLogin.asp`。
- 提交成功后，设备返回的不是服务端直接跳转，而是前端脚本把 `sessionid` 写入 `JSESSIONID` cookie，然后再跳转到 `/home.asp`。
- 页面编码是 `gb2312`。
- 当前设备在多次尝试后会切换到验证码模式。
- 当前设备还有限制：同时最多 5 个登录用户，超过后会返回“当前已有5个用户登录，请稍后再试！”。

## 已验证的登录后页面

### `/home.asp`

- 标题：`H3C M50 系统管理`
- 类型：frameset 容器页
- 已确认的 frame：
  - `title.asp`
  - `menu_admin.asp`
  - `maintain_navigation.asp`
  - `bottom.asp`

结论：`/home.asp` 自身不是业务内容页，主要负责把顶部、左侧菜单、主内容区和底部状态区拼成一个管理界面。

### `/maintain_navigation.asp`

- 标题：`Advanced Status`
- 当前是首页主内容 frame 的默认页
- 页面包含一个表单：
  - action: `/goform/aspForm?type=fireware`
  - method: `post`
  - hidden fields:
    - `CMD=SYS_ULD`
    - `param=`
    - `GO=`

结论：这个页面更像“状态总览 / 维护导航页”，里面已经出现了后端 goform 提交入口，说明后续真正的数据读取和配置动作很可能不只在 `.asp` 页面，也在 `/goform/aspForm` 这类 CGI 接口上。

### `/menu_admin.asp`

- 左侧管理菜单页
- 页面标题为空，菜单内容由脚本动态 `document.write(...)` 输出
- 已确认菜单里至少有这些分组或项：
  - 系统导航
  - 系统监控
  - 运行信息
  - 系统日志
  - 流量监控

结论：`/menu_admin.asp` 是站点地图的核心入口，但 URL 映射不直接写在当前抓到的摘要里，需要在一个稳定登录会话内继续抓完整源码或相关脚本，才能枚举全部目标页面。

## 当前阻塞点

本轮继续扩爬时遇到两个远端限制：

1. 登录页切换为验证码模式。
2. 设备提示“当前已有5个用户登录，请稍后再试！”。

这意味着现在不适合继续发起新的独立登录请求，否则只会继续堆积会话或触发验证码。

## 下一步建议

在释放掉现有登录会话之后，优先按下面顺序继续分析：

1. 只建立一个持久登录会话。
2. 抓取 `menu_admin.asp` 的完整源码，提取所有菜单项和目标 URL。
3. 递归抓取 `title.asp`、`bottom.asp` 以及菜单里指向的所有 `.asp` 页面。
4. 对每个页面记录：标题、表单 action、隐藏字段、frame、主要文本、潜在 `/goform` 接口。
5. 最后再决定 API 该做成“页面代理型”还是“字段抽取型”。