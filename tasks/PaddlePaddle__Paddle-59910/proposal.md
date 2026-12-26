# Task 7 · Make `paddle.distribution.Normal` work in PIR static programs

让 `paddle.distribution.Normal` 的 Python / NumPy 参数在 PIR static graph 中遵循正确的参数转换与 broadcast 语义。

## 任务来源

- 主题 Graph Compiler & Runtime / PIR ops
- 来源 [PaddlePaddle/Paddle #59910](https://github.com/PaddlePaddle/Paddle/pull/59910)
- `base_commit` `5b3bc5043bcbc919a4bb9e69f421d6001814b365`
- 合入日期 2024-01-16T03:31:00Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
