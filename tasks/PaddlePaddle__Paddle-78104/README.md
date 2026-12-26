# Task 29 · 修复 `paddle.cuda.device` 无法正确处理 `tensor.place` 的问题

- 主题 Compatibility & Bindings / Interop
- 来源 [PaddlePaddle/Paddle #78104](https://github.com/PaddlePaddle/Paddle/pull/78104)
- `base_commit` `d85ad0fca9513ff7d1f0a552649f9136e94cf2a5`
- 合入日期 2026-03-03

向开发者提供对应基线的源码快照与 [任务指令](instruction.md)。评测侧独立保存 [参考实现](solution/code.patch)、[冻结测试](tests/test.patch)、[运行脚本](tests/test.sh) 和 [运行环境](environment/README.md)。在彼此独立的工作区验证基线、参考实现和每个候选，使用相同的测试与运行环境。
