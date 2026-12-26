# Task 41 · 修复 `paddle.masked_fill` 和 `paddle.diag` 对 0-size Tensor 的处理

输入张量含有长度为 0 的维度时，`paddle.masked_fill` 和 `paddle.diag` 均应正常返回空张量。填充结果应与输入形状一致，对角线结果应符合指定偏移量对应的形状。反向传播应得到形状正确的梯度，非空输入的行为保持不变。

## 任务来源

- 主题 Zero-Size Semantics / Indexing
- 来源 [PaddlePaddle/Paddle #73570](https://github.com/PaddlePaddle/Paddle/pull/73570)
- `base_commit` `3efb8dbb51547f0235a402135c54ed83c2f12d61`
- 合入日期 2025-07-01

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
