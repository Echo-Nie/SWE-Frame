# Task 42 · 修复 `paddle.gather_nd` 对 0-size Tensor 的处理

当索引张量的最后一维长度为 0 时，`paddle.gather_nd` 的每个空索引都应对应完整的输入张量。例如，输入形状为 `[10, 20]`、索引形状为 `[2, 0]` 时，输出形状应为 `[2, 10, 20]`，两个切片的值都应与输入相同。梯度计算应正常，非空索引的行为保持不变。

## 任务来源

- 主题 Zero-Size Semantics / Indexing
- 来源 [PaddlePaddle/Paddle #73702](https://github.com/PaddlePaddle/Paddle/pull/73702)
- `base_commit` `a311cbc2ea18cadd6cde71de661091c60fcd9ce5`
- 合入日期 2025-07-04

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
