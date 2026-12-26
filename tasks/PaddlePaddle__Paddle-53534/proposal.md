# Task 3 · 修复 NumPy 1.24 下 `paddle.jit.to_static` 中 `paddle.to_tensor` 报错的问题

修复 NumPy 1.24 升级后，`paddle.jit.to_static` 中的 `paddle.to_tensor` 无法处理包含 Tensor 或 Variable 的 list/tuple，并完善不支持输入类型的报错信息。

## 任务来源

- 主题 Graph Compiler & Runtime / To static
- 来源 [PaddlePaddle/Paddle #53534](https://github.com/PaddlePaddle/Paddle/pull/53534)
- `base_commit` `f74237cd73c35b8a63d7981a190a302d0ebcd03f`
- 合入日期 2023-05-08

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
