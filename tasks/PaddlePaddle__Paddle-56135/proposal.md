# Task 34 · 修复 `static mode` 下 `paddle.bmm` 处理 `dynamic shape` 时的维度检查问题

修复 `paddle.bmm` 在 `static mode` 下处理包含 `-1` 的 shape 时，错误判断输入维度不匹配或无法正确推导输出 shape 的问题。

## 任务来源

- 主题 Native Operators & Kernels / Dense ops
- 来源 [PaddlePaddle/Paddle #56135](https://github.com/PaddlePaddle/Paddle/pull/56135)
- `base_commit` `4f2cf7fbcaca52bb9625dc6be944f552ea1d71d5`
- 合入日期 2023-08-16

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
