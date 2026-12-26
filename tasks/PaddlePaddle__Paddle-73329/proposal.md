# Task 13 · 支持 SOT 中的 dataclass 构造和基本访问

SOT strict mode 不能完整执行 Python `dataclass` 的构造及基本实例访问语义。

## 任务来源

- 主题 Graph Compiler & Runtime / SOT trace
- 来源 [PaddlePaddle/Paddle #73329](https://github.com/PaddlePaddle/Paddle/pull/73329)
- `base_commit` `eb9af7cf69977981198f41ae79eebabd0e3e036f`
- 合入日期 2025-06-15T09:50:03Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
