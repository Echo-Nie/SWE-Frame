# Task 17 · 新增 slice_scatter API

为 Paddle 新增 `slice_scatter` API，将 `value` 张量沿多个轴（起止、步长）嵌入到 `x` 中并返回新张量。

## 任务来源

- 主题 Tensor & NN APIs / Scatter
- 来源 [PaddlePaddle/Paddle #59973](https://github.com/PaddlePaddle/Paddle/pull/59973)
- `base_commit` `9765ba805b40db5b00c8003d24cf45013ebf2420`
- 合入日期 2023-12-26T11:04:21Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
