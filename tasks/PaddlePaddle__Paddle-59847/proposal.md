# Task 30 · 新增 nn.FractionalMaxPool2d / nn.FractionalMaxPool3d API

为 Paddle 新增 `nn.FractionalMaxPool2d` 和 `nn.FractionalMaxPool3d` API，支持分数阶最大池化操作。

## 任务来源

- 主题 Native Operators & Kernels / Pooling
- 来源 [PaddlePaddle/Paddle #59847](https://github.com/PaddlePaddle/Paddle/pull/59847)
- `base_commit` `600fc2f0e758d28c85c738c57ade718bef6daec5`
- 合入日期 2024-01-12T08:55:21Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
