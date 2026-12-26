# Task 12 · 需要支持通用 iterable 的 reduce-like 操作

SOT 不能对 generator 等通用 iterable 完整执行 `sum`、`max`、`min` 和 `map` 等 reduce-like 操作。

## 任务来源

- 主题 Graph Compiler & Runtime / SOT trace
- 来源 [PaddlePaddle/Paddle #71747](https://github.com/PaddlePaddle/Paddle/pull/71747)
- `base_commit` `243bad9d6a79d843b4db400c9f935a6d19ed48d0`
- 合入日期 2025-03-18T16:55:04Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
