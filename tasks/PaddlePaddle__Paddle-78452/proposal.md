# Task 38 · 修复 `paddle.load()` 无法读取 dataclass 配置的问题

修复 `paddle.load()` 无法恢复普通配置类和 dataclass 对象的问题，同时保持 restricted unpickler 对危险 pickle 行为的拦截。

## 任务来源

- 主题 DataLoader & I/O / Load
- 来源 [PaddlePaddle/Paddle #78452](https://github.com/PaddlePaddle/Paddle/pull/78452)
- `base_commit` `0156c9d3a222adaca16a394826654a9f449d11aa`
- 合入日期 2026-03-25T12:48:48Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
