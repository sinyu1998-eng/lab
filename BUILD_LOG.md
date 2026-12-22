# BUILD_LOG · Lab 化重构真实迭代留痕

> 2026-12-22 14:05 GMT+8 起｜本轮为**构建 → 核验 → 回填**的密集迭代，不是无人值守运行；未登录任何账号、未发消息、未刷贡献、未编收款码。

## ITER-01 · 前提核验与方案定型

- 读 CPK `config.js` v1.0.14（EXP-23 为现行末号）与 `contact-pay-kit.js` 链接注入点，确认浮标结构。
- 读 `inventory.json`（170 目录 / 3943 文件 / 15-15 渠道 200 / CPK 200，快照 13:42）与 `REPRO_MATRIX.md`（A1/B7/C4）。
- 检索并核到 2026 年「新型实验室」融资窗口的 6 个公开来源；判定**趋势成立但不构成本项目估值推断**。
- 定型：改叙事载体与信息架构，不改资产实质；Lab 为工作名，不新造主体。

## ITER-02 · 门户构建与本地自检

- 新建 `lab.json`（5 tracks / 19 资产 / 7 metrics / 3 复现级别 / 口径 / 4 条历史核验），`index.html`、`assets/style.css`（原创墨绿米白琥珀）、`assets/app.js`（零依赖渲染 + CPK 运行时读取）。
- 站点文档齐备：`README.md`、`RESEARCH_AGENDA.md`、`FUNDING_POSTURE.md`、`GOVERNANCE.md`、`llms.txt`。
- 本地自检：`node --check assets/app.js`、JSON 解析、HTML 标签闭合检查、`lab.json` 字段完整性。
- **22/22 资产链接并发实测 HTTP 200**（含 REPRO_MATRIX.html / REPRODUCIBILITY.md / POSITIONING.md 三个规格链接）；BAD 0。
- 口径自检：禁用词（估值 / 融资额 / 投资方 / 顶会一作 / 已复现成功 / 收款码 / 支付链接）在「不可说」清单外不得作为本项目主张出现。

## ITER-03 · CPK 升级与上线

- `upgrade_cpk.py` 升 v1.0.15，登记 `EXP-24`，浮标加 `Lab` 入口；幂等复跑无差异。
- `deploy.py` 建 `sinyu1998-eng/lab` 公开仓（Apache-2.0）并开 Pages；注入 `config.js?v=1.0.15` 与 `contact-pay-kit.js?v=1.0.15`。
- Pages 首次构建中间态按既有经验诊断 `pages/builds/latest`，不靠猜、不掩饰。

## ITER-04 · 核验、失败留痕与修复

- 首次 `verify.py` **16 个 FAIL**：`/lab/` 全部 404；诊断 `pages/builds/latest` 得 `status: building`，为 **Pages 构建中间态**，非部署失败；`built` 后复跑 **PASS 39 / FAIL 0**。另修一处断言：仓库实际 11 个文件（10 交付 + Apache `LICENSE`），原写 10。
- 首次 `qa_live.py` **21 PASS / 1 FAIL**：390px 横向溢出。定位到 `.metrics` 网格项默认 `min-width:auto`，被 `.metric .s` 的等宽长来源文本撑开（`scrollWidth 421 > innerWidth 390`）。修法：`grid-template-columns` 全改 `minmax(0,1fr)`、`.metric{min-width:0}`、`.s{overflow-wrap:anywhere}`（commit `3679b219a6`）。
- 复跑仍溢出：逐元素 `scrollWidth` 排查发现 `.metric .v` 的大字号 `12（A1/B7/C4）` 无断点撑到 191px（列宽 138px），`scrollWidth 410`。再修：`.v{overflow-wrap:anywhere}` + 520px 以下字号 30→23px、卡片内边距收窄（commit `1edaa4dc74`）。**两轮失败都留痕，没有改 QA 断言糊过去。**
- 最终结果写入 `data/核验结果.md` 与 `data/qa_live.json`；截图存 `预览/`。

## ITER-05 · 回填

把核验与 QA 数字回填本文件、`04_督办清单_闭环跟踪.md` 与交付总结；`deploy.py` 幂等复跑无差异。

## 边界

本轮**未**新增论文、顶会一作、团队、顾问、客户、营收、跑分、估值、投资方、已获激励；**未**改既有项目与 `pay` 段；**未**注册主体、未更名既有公司、未代签、未投递、未募资。
