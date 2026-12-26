# Task 46 · 修复 `paddle.nn.functional.softmax_with_cross_entropy` 对 0-size Tensor 的处理

- 主题 Zero-Size Semantics / Norm, loss
- 来源 [PaddlePaddle/Paddle #73880](https://github.com/PaddlePaddle/Paddle/pull/73880)
- `base_commit` `e1842d4ce364b6e8334c39a8807b256682185d23`
- 合入日期 2025-07-16

向开发者提供对应基线的源码快照与 [任务指令](instruction.md)。评测侧独立保存 [参考实现](solution/code.patch)、[冻结测试](tests/test.patch)、[运行脚本](tests/test.sh) 和 [运行环境](environment/README.md)。在彼此独立的工作区验证基线、参考实现和每个候选，使用相同的测试与运行环境。
