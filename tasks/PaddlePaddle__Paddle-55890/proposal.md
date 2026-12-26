# Task 49 · 修复 VPP 与 sharding/DP overlap 同时开启时的梯度同步问题

修复 virtual pipeline parallel 与 sharding/data parallel gradient overlap 组合使用时，gradient communication 按错误步数尺度调度的问题。

## 任务来源

- 主题 Distributed & Launch / Sync
- 来源 [PaddlePaddle/Paddle #55890](https://github.com/PaddlePaddle/Paddle/pull/55890)
- `base_commit` `42ab2c34b3dd76b54b547613e12393413350c285`
- 合入日期 2023-08-02

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
