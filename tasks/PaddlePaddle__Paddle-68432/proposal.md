# Task 33 · 为稀疏计算 multiply/divide 添加复数支持

为 Paddle 稀疏计算中的 `multiply_coo_coo`、`multiply_csr_csr`、`divide_coo_coo`、`divide_csr_csr` 添加复数支持。

## 任务来源

- 主题 Native Operators & Kernels / Sparse ops
- 来源 [PaddlePaddle/Paddle #68432](https://github.com/PaddlePaddle/Paddle/pull/68432)
- `base_commit` `979489bc3280e682f2ce8996d9b0e154ec425a59`
- 合入日期 2024-09-29T11:58:34Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
