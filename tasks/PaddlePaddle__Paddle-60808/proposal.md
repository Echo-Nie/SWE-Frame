# Task 4 · 修复动转静时 `broadcast_to` 无法处理 Tensor 维度的问题

修复 `paddle.broadcast_to` 在 static graph 或 dynamic-to-static 场景下无法接受包含 0-D Tensor dimension 的 `shape` list 的问题。

## 任务来源

- 主题 Graph Compiler & Runtime / To static
- 来源 [PaddlePaddle/Paddle #60808](https://github.com/PaddlePaddle/Paddle/pull/60808)
- `base_commit` `161551046fd4c2b8a4ce19eb50fd6f5f0eeb5645`
- 合入日期 2024-01-16

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
