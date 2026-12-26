# Task 4 · 修复动转静时 `broadcast_to` 无法处理 Tensor 维度的问题

- 主题 Graph Compiler & Runtime / To static
- 来源 [PaddlePaddle/Paddle #60808](https://github.com/PaddlePaddle/Paddle/pull/60808)
- `base_commit` `161551046fd4c2b8a4ce19eb50fd6f5f0eeb5645`
- 合入日期 2024-01-16

向开发者提供对应基线的源码快照与 [任务指令](instruction.md)。评测侧独立保存 [参考实现](solution/code.patch)、[冻结测试](tests/test.patch)、[运行脚本](tests/test.sh) 和 [运行环境](environment/README.md)。在彼此独立的工作区验证基线、参考实现和每个候选，使用相同的测试与运行环境。
