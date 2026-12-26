# Task 25 · 对齐 Tensor 与 Layer 的转换调用行为

Tensor 和 Layer 的转换调用应支持指定数据类型、设备或参考 Tensor，也应允许无参数调用。合法的位置参数与关键字参数应具有一致的行为，阻塞和复制选项应符合各自接口的约定。Layer 转换应原地生效，覆盖子层和已注册的缓冲区，并返回原对象。无效或冲突的参数应引发规定的异常。

## 任务来源

- 主题 Compatibility & Bindings / Methods
- 来源 [PaddlePaddle/Paddle #78301](https://github.com/PaddlePaddle/Paddle/pull/78301)
- `base_commit` `fd041ffe2d941d7219090cb12f6ffb10860dc851`
- 合入日期 2026-04-03T07:08:36Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
