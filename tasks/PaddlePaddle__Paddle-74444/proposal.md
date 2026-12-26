# Task 20 · 新增 `paddle.nn.functional.dropout1d`

Paddle 缺少 `paddle.nn.functional.dropout1d`，因此 2D/3D 一维通道特征无法通过兼容 API 执行按通道 dropout。

## 任务来源

- 主题 Tensor & NN APIs / NN ops
- 来源 [PaddlePaddle/Paddle #74444](https://github.com/PaddlePaddle/Paddle/pull/74444)
- `base_commit` `607dd38aead3118af96495d50b9829c78b2ecfab`
- 合入日期 2025-08-08

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
