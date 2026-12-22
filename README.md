# CloudSail Lab

独立 · 公开 · 可复现。把已上线的工程资产按**五个研究方向**组织成可核验的实验室门户。

> **状态声明**：CloudSail Lab 是工作名（working name）与研究方向组织方式，不是新注册主体，不是融资主体，不是学术机构。未融资、无估值、无投资方、未对外募资、未新增论文与团队。`pay` 段仍全 null。

## 这是什么

- 一个由 `lab.json` 驱动的静态门户：`assets/app.js` 渲染指标、研究方向、复现性分级、融资口径与核验留痕；`assets/style.css` 为原创视觉。
- 内容全部来自**已上线真实资产**：15 个线上渠道、170 个本地交付目录（`inventory.py` 实扫）、12 条研究条目分级矩阵（A1/B7/C4）、各交付包 `verify.py` 输出。
- 复用统一组件 **CPK v1.0.15 / EXP-24**：浮标、A/B 稳定分桶、实验号登记。升级脚本 `upgrade_cpk.py` 幂等。

## 文件

| 文件 | 作用 |
| --- | --- |
| `index.html` | 门户页（Hero / Live Metrics / 5 Tracks / 复现分级 / 融资口径 / 公开产出 / 人员 / FAQ） |
| `lab.json` | 唯一数据源：指标、研究方向、资产链接、分级、口径、核验历史 |
| `RESEARCH_AGENDA.md` | 5 个研究方向的问题、资产与状态 |
| `FUNDING_POSTURE.md` | 可说 / 不可说，市场事实与本项目主张分离 |
| `GOVERNANCE.md` | 公开议事、证据升级与留痕规则 |
| `BUILD_LOG.md` | 本轮真实迭代留痕 |
| `llms.txt` | 机器可读索引 |

## 复跑

```bash
python3 inventory.py                 # 重扫交付目录与 15 个渠道
python3 verify.py                    # 线上只读核验
python3 qa_live.py                   # Playwright 交互 QA
python3 deploy.py                    # 幂等部署（无差异跳过）
python3 upgrade_cpk.py               # CPK 幂等升级
```

## 边界

未登录任何账号、未发消息、未刷活跃、未提交第三方 PR、未改既有项目、未编造收款码或支付链接、未新增论文/顶会/团队/客户/营收/跑分/估值/投资方。Apache-2.0。
