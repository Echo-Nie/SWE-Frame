# Task 27 · 完善 pixel_shuffle 的 API 兼容性

`paddle.nn.functional.pixel_shuffle` 原有 Python wrapper 未接入统一的 C++-sink API 生成与参数别名机制，无法使用 PyTorch 风格的 `input` 关键字调用。该 PR 将公开 API 下沉到生成的 C++ binding，补充 `input` 别名、参数预处理和英文 API 文档，同时保持原有 pixel-shuffle 数值语义不变。

## 任务来源

- 主题 Compatibility & Bindings / Call forms
- 来源 [PaddlePaddle/Paddle #78138](https://github.com/PaddlePaddle/Paddle/pull/78138)
- `base_commit` `555b4a95615a35b301f348e081e56435a6d75da6`
- 合入日期 2026-03-11 02:13:30 UTC

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
