# Task 6 · 在 PIR 路径下补齐 sequence_mask 算子支持

在 PIR 路径下补齐 `sequence_mask` 算子支持，使相关动态图转静态 / sequence 用例可在 PIR 下正确运行并通过验证。

## 任务来源

- 主题 Graph Compiler & Runtime / PIR ops
- 来源 [PaddlePaddle/Paddle #59348](https://github.com/PaddlePaddle/Paddle/pull/59348)
- `base_commit` `1001b3234973fb1fd2d6ede7afe918c82c792d66`
- 合入日期 2023-12-08

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
