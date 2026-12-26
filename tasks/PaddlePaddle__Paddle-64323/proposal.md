# Task 11 · 支持 SOT 动态整数输入与缓存复用

SOT 会把整数函数参数视为固定常量并按具体值生成 guard，导致不同整数输入不断触发重新翻译，无法将其提升为可参与形状和算术计算的动态符号输入。

## 任务来源

- 主题 Graph Compiler & Runtime / SOT trace
- 来源 [PaddlePaddle/Paddle #64323](https://github.com/PaddlePaddle/Paddle/pull/64323)
- `base_commit` `34577c4c9a14a808fd6abec145f796b30ec93c60`
- 合入日期 2024-05-19T12:57:37Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
