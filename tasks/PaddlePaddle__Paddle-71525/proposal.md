# Task 14 · 为 SOT 信息报告增加可逆序列化能力

SOT 收集的 breakgraph reason 和 subgraph 信息只能生成面向人工阅读的摘要，无法输出并恢复可供工具稳定消费的序列化报告。

## 任务来源

- 主题 Graph Compiler & Runtime / SOT info
- 来源 [PaddlePaddle/Paddle #71525](https://github.com/PaddlePaddle/Paddle/pull/71525)
- `base_commit` `2ab13a83ce55baea53d856bf3a89cc6e490c35d6`
- 合入日期 2025-03-11T11:14:05Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
