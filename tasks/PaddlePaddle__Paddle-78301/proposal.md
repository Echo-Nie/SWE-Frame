# Task 25 · 对齐 Tensor 与 Layer 的转换调用行为

`paddle.nn.Layer.to` 与 `paddle.Tensor.to` 原有的参数顺序和调用重载不完整，无法覆盖常见的 dtype、device、参考 Tensor、阻塞选项和 `copy` 参数调用形式。该 PR 统一两个 API 的参数解析入口，补齐位置参数和关键字参数组合，并保持 Layer 原地转换及返回自身的行为。

## 任务来源

- 主题 Compatibility & Bindings / Methods
- 来源 [PaddlePaddle/Paddle #78301](https://github.com/PaddlePaddle/Paddle/pull/78301)
- `base_commit` `fd041ffe2d941d7219090cb12f6ffb10860dc851`
- 合入日期 2026-04-03T07:08:36Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
