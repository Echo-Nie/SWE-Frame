# Task 5 · 在 PIR 路径下补齐 memcpy 算子支持

在 PIR 路径下补齐 `memcpy` 算子支持，使动转静场景下 Tensor 在设备间拷贝相关用例可在 PIR 下正确运行。

## 任务来源

- 主题 Graph Compiler & Runtime / PIR ops
- 来源 [PaddlePaddle/Paddle #57741](https://github.com/PaddlePaddle/Paddle/pull/57741)
- `base_commit` `f984ed1a56960aeee0059c67b965406984565356`
- 合入日期 2023-10-23

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
