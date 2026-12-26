# Task 9 · 补齐 PIR OpResult 的比较、位运算与标量幂行为

PIR 静态图中的 `OpResult` 缺少不等与位运算符支持，部分位运算接口也没有进入 PIR 分支；同时标量幂运算会因标量构造入口不兼容而在构图阶段失败，已有的大小比较行为则需要保持不回归。

## 任务来源

- 主题 Graph Compiler & Runtime / PIR values
- 来源 [PaddlePaddle/Paddle #58343](https://github.com/PaddlePaddle/Paddle/pull/58343)
- `base_commit` `2c45c5eb70e14413d7a00aa75272e28e3c9b6862`
- 合入日期 2023-10-30T03:46:14Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
