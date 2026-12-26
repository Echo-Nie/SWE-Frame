# Task 53 · 让 learning-rate scheduler 可以直接接收 optimizer

常用 learning-rate scheduler 只能接收数值学习率，不能直接接收已经创建好的 optimizer，导致兼容写法报错且无法自动关联二者。

## 任务来源

- 主题 Optimizers & Schedulers / LR policy
- 来源 [PaddlePaddle/Paddle #79197](https://github.com/PaddlePaddle/Paddle/pull/79197)
- `base_commit` `06d8af53d39ef6622689bab27e1cd03a2ffab0f3`
- 合入日期 2026-06-08T06:44:24Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
