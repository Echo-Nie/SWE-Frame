# Task 8 · 补齐 PIR OpResult 的常用二元运算符

PIR 静态图中的 `OpResult` 缺少幂、整除、取模和矩阵乘法运算符，使用 `**`、`//`、`%`、`@` 会直接报 `TypeError`；同时 `floor_divide` 未识别 PIR 模式，会错误进入旧静态图分支。

## 任务来源

- 主题 Graph Compiler & Runtime / PIR values
- 来源 [PaddlePaddle/Paddle #58219](https://github.com/PaddlePaddle/Paddle/pull/58219)
- `base_commit` `4dbd3f7d8a3a54066939a2e1acc46fadadf65c11`
- 合入日期 2023-10-23T03:41:44Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
