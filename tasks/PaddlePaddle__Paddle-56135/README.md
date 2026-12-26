# Task 34 · 修复 `static mode` 下 `paddle.bmm` 处理 `dynamic shape` 时的维度检查问题

- 主题 Native Operators & Kernels / Dense ops
- 来源 [PaddlePaddle/Paddle #56135](https://github.com/PaddlePaddle/Paddle/pull/56135)
- `base_commit` `4f2cf7fbcaca52bb9625dc6be944f552ea1d71d5`
- 合入日期 2023-08-16

向开发者提供对应基线的源码快照与 [任务指令](instruction.md)。评测侧独立保存 [参考实现](solution/code.patch)、[冻结测试](tests/test.patch)、[运行脚本](tests/test.sh) 和 [运行环境](environment/README.md)。在彼此独立的工作区验证基线、参考实现和每个候选，使用相同的测试与运行环境。
