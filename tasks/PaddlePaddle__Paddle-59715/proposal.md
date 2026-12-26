# Task 18 · 新增 matrix_exp API

为 Paddle 新增 `matrix_exp` API，使用 scaling-and-squaring + Padé 近似计算方阵的矩阵指数。

## 任务来源

- 主题 Tensor & NN APIs / Linear alg.
- 来源 [PaddlePaddle/Paddle #59715](https://github.com/PaddlePaddle/Paddle/pull/59715)
- `base_commit` `3edda65cca8d44a1bddea70ac6f04f2b95430e9c`
- 合入日期 2023-12-21T13:18:18Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
