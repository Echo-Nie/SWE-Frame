# Task 31 · 为 MaxPool1D/2D/3D 添加 dilation 支持

为 `MaxPool1D/2D/3D` 及 `F.max_pool1d/2d/3d` 算子添加 `dilation` 参数，使其支持空洞池化。补齐相关 API 的语义，丰富其功能，进步增强算子库的兼容性。

## 任务来源

- 主题 Native Operators & Kernels / Pooling
- 来源 [PaddlePaddle/Paddle #77495](https://github.com/PaddlePaddle/Paddle/pull/77495)
- `base_commit` `0604f65af5397848b6803c2bf577b9b82b8d8e08`
- 合入日期 2026-02-06T02:59:55Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
