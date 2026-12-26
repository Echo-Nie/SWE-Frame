# Task 35 · 修复 distributed spawn 场景下多进程 DataLoader 无法启动的问题

多进程 DataLoader 在 `spawn` 环境中无法序列化 worker 或 reader 的启动任务，导致子进程创建失败。

## 任务来源

- 主题 DataLoader & I/O / Workers
- 来源 [PaddlePaddle/Paddle #27247](https://github.com/PaddlePaddle/Paddle/pull/27247)
- `base_commit` `aae41c6fca67be6a090d4f83bdf6160737d15162`
- 合入日期 2020-09-14T05:51:32Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
