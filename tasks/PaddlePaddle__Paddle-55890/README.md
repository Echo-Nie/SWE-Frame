# Task 49 · 修复 VPP 与 sharding/DP overlap 同时开启时的梯度同步问题

- 主题 Distributed & Launch / Sync
- 来源 [PaddlePaddle/Paddle #55890](https://github.com/PaddlePaddle/Paddle/pull/55890)
- `base_commit` `42ab2c34b3dd76b54b547613e12393413350c285`
- 合入日期 2023-08-02

向开发者提供对应基线的源码快照与 [任务指令](instruction.md)。评测侧独立保存 [参考实现](solution/code.patch)、[冻结测试](tests/test.patch)、[运行脚本](tests/test.sh) 和 [运行环境](environment/README.md)。在彼此独立的工作区验证基线、参考实现和每个候选，使用相同的测试与运行环境。
