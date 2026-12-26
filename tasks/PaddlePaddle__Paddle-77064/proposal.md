# Task 26 · 增强 allclose 的 API 兼容性

`paddle.allclose` 应支持将 `input`、`other` 分别作为 `x`、`y` 的别名，混用原参数名与别名时结果应与位置参数调用一致。Tensor 方法也应接受 `other`。这两种调用仍返回标量布尔 Tensor，`paddle.compat.allclose` 则返回 Python `bool`。容差、NaN 处理和动静态图行为保持不变。

## 任务来源

- 主题 Compatibility & Bindings / Call forms
- 来源 [PaddlePaddle/Paddle #77064](https://github.com/PaddlePaddle/Paddle/pull/77064)
- `base_commit` `1a6a9ab02e12fd792d036dc78b94f46a1371e6fa`
- 合入日期 2025-12-25 11:41:33 UTC

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
