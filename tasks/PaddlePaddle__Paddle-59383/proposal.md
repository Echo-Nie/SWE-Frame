# Task 16 · 为 Paddle 新增 masked_scatter API

为 Paddle 新增 `masked_scatter` / `masked_scatter_` API（对齐常见 masked scatter 语义），并纳入后续小修以保证 mask 类型与静态图相关边界行为可用、可测。

## 任务来源

- 主题 Tensor & NN APIs / Scatter
- 来源 [PaddlePaddle/Paddle #59383](https://github.com/PaddlePaddle/Paddle/pull/59383)
- `base_commit` `a8d5117371e8b9d16ff28011329bc04104eaf50a`
- 合入日期 2023-12-13

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
