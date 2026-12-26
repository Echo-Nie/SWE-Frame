# Task 36 · 为 DataLoader 增加 worker 数量自动调优能力

DataLoader 缺少按实际读取耗时自动选择 worker 数量的能力，用户只能反复手动调整 `num_workers`。

## 任务来源

- 主题 DataLoader & I/O / Workers
- 来源 [PaddlePaddle/Paddle #41202](https://github.com/PaddlePaddle/Paddle/pull/41202)
- `base_commit` `23d1b3e8ed8187bfb3bd926934dd6cc71e691e53`
- 合入日期 2022-04-22T04:31:39Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
