# Task 37 · 修复 `persistent_workers=True` 时提前结束迭代而导致 DataLoader 崩溃

- 主题 DataLoader & I/O / Workers
- 来源 [PaddlePaddle/Paddle #65724](https://github.com/PaddlePaddle/Paddle/pull/65724)
- `base_commit` `9a4caad68bca019e85847eb99da57f060e01caa5`
- 合入日期 2024-07-17

向开发者提供对应基线的源码快照与 [任务指令](instruction.md)。评测侧独立保存 [参考实现](solution/code.patch)、[冻结测试](tests/test.patch)、[运行脚本](tests/test.sh) 和 [运行环境](environment/README.md)。在彼此独立的工作区验证基线、参考实现和每个候选，使用相同的测试与运行环境。
