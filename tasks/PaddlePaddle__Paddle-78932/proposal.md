# Task 39 · 让 TensorDataset 支持常见的多参数写法

`TensorDataset` 无法直接接收一个或多个 Tensor 作为独立参数，并且不能从 `paddle.utils.data` 使用同名 API。

## 任务来源

- 主题 DataLoader & I/O / Input API
- 来源 [PaddlePaddle/Paddle #78932](https://github.com/PaddlePaddle/Paddle/pull/78932)
- `base_commit` `7b7e53fd28956700e5ed1ce68eb2aaeb59829777`
- 合入日期 2026-05-11T08:51:45Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
