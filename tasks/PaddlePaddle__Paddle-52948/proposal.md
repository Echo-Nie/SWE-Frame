# Task 2 · 在静态图与动转静场景下支持 Tensor.register_hook

在静态图与动转静（`to_static`）场景下支持 `Tensor.register_hook`，使反向 hook 能正确触发，且梯度结果与动态图一致。

## 任务来源

- 主题 Graph Compiler & Runtime / Hooks
- 来源 [PaddlePaddle/Paddle #52948](https://github.com/PaddlePaddle/Paddle/pull/52948)
- `base_commit` `cf6cbc347970a1fd2c9d76e427880139789497af`
- 合入日期 2023-04-27

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
