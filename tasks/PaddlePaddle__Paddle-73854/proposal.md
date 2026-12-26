# Task 45 · 修复 `paddle.nn.functional.instance_norm` 对 0-size Tensor 的处理

`paddle.nn.functional.instance_norm` 在动态图模式下对 0-size tensor（任意维度含有 0）的输入缺少显式处理，前向进入底层算子时出错，反向未正确填充梯度为 0，需要补齐 0-size tensor 支持。

## 任务来源

- 主题 Zero-Size Semantics / Norm, loss
- 来源 [PaddlePaddle/Paddle #73854](https://github.com/PaddlePaddle/Paddle/pull/73854)
- `base_commit` `6ad407d1aaf34c41e193361d22f10c39946b715f`
- 合入日期 2025-07-22

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
