# Task 40 · 为 `paddle.io.DistributedBatchSampler` 增加 `DistributedSampler` 别名和 `seed` 参数

为 `paddle.io.DistributedBatchSampler` 增加 `paddle.utils.data.DistributedSampler` API 别名，并增加可配置的 `seed` 参数。

## 任务来源

- 主题 DataLoader & I/O / Input API
- 来源 [PaddlePaddle/Paddle #79268](https://github.com/PaddlePaddle/Paddle/pull/79268)
- `base_commit` `722421e3a49eadf5ea774639c3d8147aced333ce`
- 合入日期 2026-06-08

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
