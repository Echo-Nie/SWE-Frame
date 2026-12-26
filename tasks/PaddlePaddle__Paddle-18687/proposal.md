# Task 47 · 为参数服务器分布式训练增加统一的本地启动入口

为本地参数服务器训练提供统一启动入口，根据 server/worker 数量生成一致的进程环境并管理完整任务生命周期。

## 任务来源

- 主题 Distributed & Launch / Launch
- 来源 [PaddlePaddle/Paddle #18687](https://github.com/PaddlePaddle/Paddle/pull/18687)
- `base_commit` `d07ad4c6059db28c5f384a25190385742d9ba718`
- 合入日期 2019-07-22T14:11:50Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
