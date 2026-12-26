# Task 1 · 修复 `ConditionalBlock` 复用失效 `Scope` 的问题

修复 `ConditionalBlock` 重复执行时可能复用已失效 child scope，导致 new executor 使用无效 execution state 的问题。

## 任务来源

- 主题 Graph Compiler & Runtime / Scopes
- 来源 [PaddlePaddle/Paddle #50086](https://github.com/PaddlePaddle/Paddle/pull/50086)
- `base_commit` `fe811625db37300f74064a52e80c130d7ae347ed`
- 合入日期 2023-02-09

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
