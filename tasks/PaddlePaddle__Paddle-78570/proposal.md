# Task 52 · 为 Optimizer `step` API 增加 `closure` 参数支持

为 `Optimizer.step()`、`Adam.step()` 和 `AdamW.step()` 增加可选 `closure` 参数，使其能够执行 closure、返回 loss，并继续完成参数更新。

## 任务来源

- 主题 Optimizers & Schedulers / Opt. step
- 来源 [PaddlePaddle/Paddle #78570](https://github.com/PaddlePaddle/Paddle/pull/78570)
- `base_commit` `d8f60c6d12d57d653c97a6c9298f0c11b2db9b2a`
- 合入日期 2026-04-17

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
