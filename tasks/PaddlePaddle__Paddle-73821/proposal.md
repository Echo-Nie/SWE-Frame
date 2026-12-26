# Task 44 · 修复 `paddle.nn.functional.pad` 对 0-size Tensor 的处理

当输入张量为空时，常量填充的输出形状应符合指定的填充范围，所有输出元素均应等于指定的填充值，反向传播应返回与输入形状一致的梯度。当填充参数本身是空张量时，结果应为输入的独立副本。常规填充行为保持不变。

## 任务来源

- 主题 Zero-Size Semantics / Conv / pad
- 来源 [PaddlePaddle/Paddle #73821](https://github.com/PaddlePaddle/Paddle/pull/73821)
- `base_commit` `4c0a9e966c763e900222ee8457060b845b7e1664`
- 合入日期 2025-07-09

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
