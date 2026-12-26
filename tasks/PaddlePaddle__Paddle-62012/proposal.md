# Task 10 · 修复 SOT 在 Tensor 条件分支后找不到局部变量的问题

SOT 在 Tensor 条件分支处打断子图时，会错误读取分支中尚未创建的局部变量，导致继续执行函数生成失败并报出 `Can not get var`。

## 任务来源

- 主题 Graph Compiler & Runtime / SOT trace
- 来源 [PaddlePaddle/Paddle #62012](https://github.com/PaddlePaddle/Paddle/pull/62012)
- `base_commit` `1b68a51dbdc6b4e93a0c8e28df74e8d881272501`
- 合入日期 2024-02-26T11:23:52+08:00

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
