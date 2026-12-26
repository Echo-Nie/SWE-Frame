# Task 35 · 修复 distributed spawn 场景下多进程 DataLoader 无法启动的问题

- 主题 DataLoader & I/O / Workers
- 来源 [PaddlePaddle/Paddle #27247](https://github.com/PaddlePaddle/Paddle/pull/27247)
- `base_commit` `aae41c6fca67be6a090d4f83bdf6160737d15162`
- 合入日期 2020-09-14T05:51:32Z

向开发者提供对应基线的源码快照与 [任务指令](instruction.md)。评测侧独立保存 [参考实现](solution/code.patch)、[冻结测试](tests/test.patch)、[运行脚本](tests/test.sh) 和 [运行环境](environment/README.md)。在彼此独立的工作区验证基线、参考实现和每个候选，使用相同的测试与运行环境。
