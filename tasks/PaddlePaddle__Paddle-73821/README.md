# Task 44 · 修复 `paddle.nn.functional.pad` 对 0-size Tensor 的处理

- 主题 Zero-Size Semantics / Conv / pad
- 来源 [PaddlePaddle/Paddle #73821](https://github.com/PaddlePaddle/Paddle/pull/73821)
- `base_commit` `4c0a9e966c763e900222ee8457060b845b7e1664`
- 合入日期 2025-07-09

向开发者提供对应基线的源码快照与 [任务指令](instruction.md)。评测侧独立保存 [参考实现](solution/code.patch)、[冻结测试](tests/test.patch)、[运行脚本](tests/test.sh) 和 [运行环境](environment/README.md)。在彼此独立的工作区验证基线、参考实现和每个候选，使用相同的测试与运行环境。
