# Task 23 · 为 Tensor / Variable 新增 apply / apply_ API

为 Paddle Tensor / Variable 新增 `apply` / `apply_` API，使用户能对 Tensor 元素逐元素应用自定义可调用对象，并在动态图与相关静态路径下可用、可测。

## 任务来源

- 主题 Compatibility & Bindings / Methods
- 来源 [PaddlePaddle/Paddle #59374](https://github.com/PaddlePaddle/Paddle/pull/59374)
- `base_commit` `4af8ecca447eba12cf57597d95935b0b5f4311b1`
- 合入日期 2023-12-26

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
