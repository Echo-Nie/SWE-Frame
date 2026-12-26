# Task 32 · 新增 sparse.mask_as API

为 Paddle 新增 `sparse.mask_as` API，支持根据给定的稀疏 mask 从稠密 Tensor 中提取对应位置的值，输出稀疏 Tensor。

## 任务来源

- 主题 Native Operators & Kernels / Sparse ops
- 来源 [PaddlePaddle/Paddle #64320](https://github.com/PaddlePaddle/Paddle/pull/64320)
- `base_commit` `605f5e20305db0e4932a20d3e0e6cf7d7d9631d8`
- 合入日期 2024-06-07T09:10:27Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
