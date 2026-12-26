# Task 45 · 修复 `paddle.nn.functional.instance_norm` 对 0-size Tensor 的处理

- 主题 Zero-Size Semantics / Norm, loss
- 来源 [PaddlePaddle/Paddle #73854](https://github.com/PaddlePaddle/Paddle/pull/73854)
- `base_commit` `6ad407d1aaf34c41e193361d22f10c39946b715f`
- 合入日期 2025-07-22

向开发者提供对应基线的源码快照与 [任务指令](instruction.md)。评测侧独立保存 [参考实现](solution/code.patch)、[冻结测试](tests/test.patch)、[运行脚本](tests/test.sh) 和 [运行环境](environment/README.md)。在彼此独立的工作区验证基线、参考实现和每个候选，使用相同的测试与运行环境。
