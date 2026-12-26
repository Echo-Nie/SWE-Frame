# Task 37 · 修复 `persistent_workers=True` 时提前结束迭代而导致 DataLoader 崩溃

修复 `DataLoader` 在启用 `persistent_workers=True`、提前结束 epoch 并复用 iterator 时，batch structure metadata 失配导致后续 iteration 崩溃的问题。

## 任务来源

- 主题 DataLoader & I/O / Workers
- 来源 [PaddlePaddle/Paddle #65724](https://github.com/PaddlePaddle/Paddle/pull/65724)
- `base_commit` `9a4caad68bca019e85847eb99da57f060e01caa5`
- 合入日期 2024-07-17

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
