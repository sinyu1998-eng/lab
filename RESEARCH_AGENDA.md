# Research Agenda · 五个研究方向

> 数据源 `lab.json` 的 `tracks`；22/22 资产链接实测 HTTP 200。状态如实标注，未达成的不写成已达成。

## T1 · Agent 互操作与交付凭证 / Agent Interop & Settlement Attestation
**问题**：两个 Agent 做完一笔活儿，谁证明活儿干完、钱该不该付、出问题找谁？
**状态**：原型可运行 · 规格级
**资产**：[A2A 交付柜台](https://sinyu1998-eng.github.io/a2a/) · [TaskEnvelope 状态机](https://sinyu1998-eng.github.io/a2a/kit/task-envelope.js) · [SDK / Broker 接入台](https://sinyu1998-eng.github.io/sdk/) · [九段状态机规格](https://sinyu1998-eng.github.io/research-repro/docs/REPRO_MATRIX.html)
**证据**：`node kit/task-envelope.js --self-test` → 21/21；`--broker` 真实联动取回 `NEEDS_CREDENTIAL`（缺 `ATTESTER_PRIVATE_KEY` / `SCHEMA_UID`），不伪造上链或收款。

## T2 · 算力与基准 / Compute & Benchmarking
**问题**：不同 GPU 与推理栈，能不能用第三方、可复跑的基准框架说清楚？
**状态**：标价目录已上线 · 跑分未复现
**资产**：[GPT 算力价格台](https://sinyu1998-eng.github.io/compute/) · [OpenSilicon](https://sinyu1998-eng.github.io/opensilicon/) · [复现规格](https://sinyu1998-eng.github.io/opensilicon/docs/REPRODUCIBILITY.md) · [定位结论](https://sinyu1998-eng.github.io/opensilicon/docs/POSITIONING.md)
**证据**：定位为第三方基准框架与当代 GPU 适配；未发布未复现跑分，P1 复现需 NVIDIA 卡。

## T3 · 具身与现场部署 / Embodied & Field Deployment
**问题**：前向部署小队进经营现场，人做过的每一步怎么变成可复用 AI 能力？
**状态**：内容与设计级 · 真机实拍未做
**资产**：[CloudSail 眼镜宣传片](https://sinyu1998-eng.github.io/glasses-film/) · [FDE 社区（含工坊推文备稿）](https://sinyu1998-eng.github.io/fde-community/) · [AI STEAM 逐条付费](https://sinyu1998-eng.github.io/ai-steam/)
**证据**：宣传片 16 幕 / 32 项功能（已实现 13、工程目标 8 组、规划 9）、1920×1080 / 67.2s；无真机实拍与旁白，如实标注。

## T4 · 学习与社区 / Learning & Community
**问题**：课程、Skill、Agent 与公开构建日志，怎么按条目而非整包交付？
**状态**：可交互站点已上线
**资产**：[FDE 社区](https://sinyu1998-eng.github.io/fde-community/) · [AI STEAM 逐条解锁](https://sinyu1998-eng.github.io/ai-steam/) · [课程与训练页](https://sinyu1998-eng.github.io/ai-frontier-under-30/courses/) · [Build in Public](https://sinyu1998-eng.github.io/buildinpublic/)
**证据**：7 分类 / 41 条内容；18 篇推文状态如实写「备稿 · 未发布」；逐条付费复用同一把 Ed25519 公钥本地验签，只读不签发。

## T5 · 可复现性与治理 / Reproducibility & Governance
**问题**：哪些是事实、哪些是规格、哪些只是计划？能不能一条命令查清？
**状态**：L1 规格级 · 无授权数据不生成结果
**资产**：[科研成果复现台](https://sinyu1998-eng.github.io/research-repro/) · [12 条分级矩阵](https://sinyu1998-eng.github.io/research-repro/docs/REPRO_MATRIX.html) · [统一交付台](https://sinyu1998-eng.github.io/delivery/) · [研究档案页](https://sinyu1998-eng.github.io/research/)
**证据**：`pipeline.py --check` 在无授权数据时按设计退出码 2，明确拒绝生成示例数据；12 条原件 PDF 均不在公开工作区。

## 升级规则

拿到论文原件只升级**证据等级**（B/C → A），不制造「代码复现」；L1 → L2 需授权数据 + 环境锁定 + 一条命令跑完 + 原始日志与结果哈希；L2 → L3 需第三方独立复核并出具可核验记录。每次升级在 `DECISIONS.md` / `BUILD_LOG.md` 留痕。
