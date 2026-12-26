# Task 51 · Make LookAhead optimizer work in PIR static programs

让 `paddle.incubate.optimizer.LookAhead` 在 PIR static graph 中具备与旧 static graph 对等的基本组网能力，包括：

## 任务来源

- 主题 Optimizers & Schedulers / Opt. step
- 来源 [PaddlePaddle/Paddle #60346](https://github.com/PaddlePaddle/Paddle/pull/60346)
- `base_commit` `ac2de38a80dd6f2c66b4ef4ad515e209a0470fef`
- 合入日期 2023-12-27T06:54:07Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
