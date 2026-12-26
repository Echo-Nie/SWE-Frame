# Task 46 · 修复 `paddle.nn.functional.softmax_with_cross_entropy` 对 0-size Tensor 的处理

`paddle.nn.functional.softmax_with_cross_entropy` 在输入 logits 为 0-size Tensor 时，CPU/GPU/XPU kernel 未处理 0-size 边界情况导致出错，需要在 kernel 入口添加 0-size 早期返回逻辑。

## 任务来源

- 主题 Zero-Size Semantics / Norm, loss
- 来源 [PaddlePaddle/Paddle #73880](https://github.com/PaddlePaddle/Paddle/pull/73880)
- `base_commit` `e1842d4ce364b6e8334c39a8807b256682185d23`
- 合入日期 2025-07-16

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
