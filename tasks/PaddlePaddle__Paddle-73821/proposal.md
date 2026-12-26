# Task 44 · 修复 `paddle.nn.functional.pad` 对 0-size Tensor 的处理

`paddle.nn.functional.pad` 及其底层 C++ kernel（CPU/GPU/XPU 的 pad 和 pad3d）对 0-size tensor 输入缺少显式处理，导致前向无法正确填充 `pad_value`、反向梯度计算异常，需要在 kernel 中添加 0-size 早期返回逻辑，并在 Python API 层处理 0-size pad Tensor 输入。

## 任务来源

- 主题 Zero-Size Semantics / Conv / pad
- 来源 [PaddlePaddle/Paddle #73821](https://github.com/PaddlePaddle/Paddle/pull/73821)
- `base_commit` `4c0a9e966c763e900222ee8457060b845b7e1664`
- 合入日期 2025-07-09

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
