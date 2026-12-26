# Task 19 · 新增 cholesky_inverse API

为 Paddle 新增 `cholesky_inverse` API，根据对称正定矩阵的 Cholesky 因子（下三角或上三角）计算其逆矩阵。

## 任务来源

- 主题 Tensor & NN APIs / Linear alg.
- 来源 [PaddlePaddle/Paddle #64519](https://github.com/PaddlePaddle/Paddle/pull/64519)
- `base_commit` `2d746f9719ddd35e9e9f1330b019d996bdafbfac`
- 合入日期 2024-06-11T02:33:18Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
