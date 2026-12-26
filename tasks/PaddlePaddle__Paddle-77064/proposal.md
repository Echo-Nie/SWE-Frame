# Task 26 · 增强 allclose 的 API 兼容性

`paddle.allclose` 原有 Python wrapper 未接入统一的 C++-sink API 生成与参数别名机制，不能完整支持 `input`/`other` 兼容参数；同时 Paddle 缺少返回 Python `bool`、签名与 PyTorch 对齐的兼容入口。该 PR 将 `allclose` 下沉到 C++ 绑定，补充函数和 Tensor 方法的参数别名，并新增 `paddle.compat.allclose`。

## 任务来源

- 主题 Compatibility & Bindings / Call forms
- 来源 [PaddlePaddle/Paddle #77064](https://github.com/PaddlePaddle/Paddle/pull/77064)
- `base_commit` `1a6a9ab02e12fd792d036dc78b94f46a1371e6fa`
- 合入日期 2025-12-25 11:41:33 UTC

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
