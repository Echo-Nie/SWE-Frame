# Task 24 · 为 Tensor 增加 `requires_grad` 属性

为动态图、静态图和 PIR 模式下的 Tensor 增加统一的 `requires_grad` 属性，使调用方能够通过兼容接口读取和设置 Tensor 是否参与梯度计算。

## 任务来源

- 主题 Compatibility & Bindings / Methods
- 来源 [PaddlePaddle/Paddle #74491](https://github.com/PaddlePaddle/Paddle/pull/74491)
- `base_commit` `01666a6667e744874d7f7c379b2649d8bae67f09`
- 合入日期 2025-08-13

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
