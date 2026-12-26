# Task 22 · 新增 `paddle.nn.init.sparse_` 并补齐动态图下的返回值

新增用于二维 Tensor 的 `paddle.nn.init.sparse_()`，并统一函数式原地 initializer 在动态图模式下的返回行为。

## 任务来源

- 主题 Tensor & NN APIs / NN ops
- 来源 [PaddlePaddle/Paddle #79310](https://github.com/PaddlePaddle/Paddle/pull/79310)
- `base_commit` `14f2f9df49bd9bd7fd94eb9cdef850c581243784`
- 合入日期 2026-06-21

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
