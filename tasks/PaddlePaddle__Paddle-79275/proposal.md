# Task 21 · 新增 flex_attention mask 组合 API

为 flex attention 新增 `or_masks` 和 `and_masks` 公共 API，使调用方能够组合一个或多个 mask 函数，并正确处理单个 mask、空输入和非法输入。

## 任务来源

- 主题 Tensor & NN APIs / NN ops
- 来源 [PaddlePaddle/Paddle #79275](https://github.com/PaddlePaddle/Paddle/pull/79275)
- `base_commit` `1d14ac949cd00747df9c828537f5fbff51b1f85f`
- 合入日期 2026-06-12

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
