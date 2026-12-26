# Task 29 · 修复 `paddle.cuda.device` 无法正确处理 `tensor.place` 的问题

修复 device context 接收 Tensor 返回的 generic `Place` 时丢失真实 device type 或 device id 的问题。

## 任务来源

- 主题 Compatibility & Bindings / Interop
- 来源 [PaddlePaddle/Paddle #78104](https://github.com/PaddlePaddle/Paddle/pull/78104)
- `base_commit` `d85ad0fca9513ff7d1f0a552649f9136e94cf2a5`
- 合入日期 2026-03-03

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
