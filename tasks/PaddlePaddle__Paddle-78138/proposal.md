# Task 27 · 完善 pixel_shuffle 的 API 兼容性

在动态图和静态图中，`paddle.nn.functional.pixel_shuffle` 通过位置参数、`x=` 或 `input=` 接收同一输入时，输出的数值、形状、布局、数据类型及梯度均应一致。原有放大倍数、数据格式和名称参数的行为及错误检查保持不变，英文文档应准确说明这些调用形式。

## 任务来源

- 主题 Compatibility & Bindings / Call forms
- 来源 [PaddlePaddle/Paddle #78138](https://github.com/PaddlePaddle/Paddle/pull/78138)
- `base_commit` `555b4a95615a35b301f348e081e56435a6d75da6`
- 合入日期 2026-03-11 02:13:30 UTC

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
