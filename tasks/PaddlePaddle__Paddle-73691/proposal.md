# Task 43 · 修复 `paddle.nn.functional.conv1d/conv2d/conv3d` 对 0-size Tensor 的处理

一维、二维和三维卷积都应支持含有零长度维度的输入。输出形状应符合输入尺寸和卷积参数，输出与输入梯度均应为全零张量。非空输入的卷积结果应保持不变。

## 任务来源

- 主题 Zero-Size Semantics / Conv / pad
- 来源 [PaddlePaddle/Paddle #73691](https://github.com/PaddlePaddle/Paddle/pull/73691)
- `base_commit` `3efb8dbb51547f0235a402135c54ed83c2f12d61`
- 合入日期 2025-07-01

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
