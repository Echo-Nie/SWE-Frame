# Task 43 · 修复 `paddle.nn.functional.conv1d/conv2d/conv3d` 对 0-size Tensor 的处理

`paddle.nn.functional.conv1d/conv2d/conv3d` 在输入为 0-size Tensor 时，CPU/GPU/XPU kernel 未处理 0-size 边界情况导致崩溃或报错，需要在 kernel 入口添加 0-size 早期返回逻辑，并修复 InferMeta 的形状计算。

## 任务来源

- 主题 Zero-Size Semantics / Conv / pad
- 来源 [PaddlePaddle/Paddle #73691](https://github.com/PaddlePaddle/Paddle/pull/73691)
- `base_commit` `3efb8dbb51547f0235a402135c54ed83c2f12d61`
- 合入日期 2025-07-01

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
