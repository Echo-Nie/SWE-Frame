# Task 15 · 新增 atleast_1d / atleast_2d / atleast_3d API

为 Paddle 新增 `atleast_1d` / `atleast_2d` / `atleast_3d` API，将标量或低维输入转换为至少具有指定维度的张量。

## 任务来源

- 主题 Tensor & NN APIs / Shapes
- 来源 [PaddlePaddle/Paddle #58323](https://github.com/PaddlePaddle/Paddle/pull/58323)
- `base_commit` `431a0d53bd1578385ebcd3021f08d88ed6f75c70`
- 合入日期 2023-11-16T12:29:50Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
