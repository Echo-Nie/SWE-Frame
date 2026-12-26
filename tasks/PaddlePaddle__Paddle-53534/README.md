# Task 3 · 修复 NumPy 1.24 下 `paddle.jit.to_static` 中 `paddle.to_tensor` 报错的问题

- 主题 Graph Compiler & Runtime / To static
- 来源 [PaddlePaddle/Paddle #53534](https://github.com/PaddlePaddle/Paddle/pull/53534)
- `base_commit` `f74237cd73c35b8a63d7981a190a302d0ebcd03f`
- 合入日期 2023-05-08

向开发者提供对应基线的源码快照与 [任务指令](instruction.md)。评测侧独立保存 [参考实现](solution/code.patch)、[冻结测试](tests/test.patch)、[运行脚本](tests/test.sh) 和 [运行环境](environment/README.md)。在彼此独立的工作区验证基线、参考实现和每个候选，使用相同的测试与运行环境。
