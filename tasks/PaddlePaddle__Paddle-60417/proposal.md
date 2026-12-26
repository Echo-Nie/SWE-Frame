# Task 50 · auto-tuner 中断后无法从历史记录继续运行

auto-tuner 重新启动后无法复用历史 CSV 中已经完成的配置，会重复运行全部调优任务。

## 任务来源

- 主题 Distributed & Launch / Resume
- 来源 [PaddlePaddle/Paddle #60417](https://github.com/PaddlePaddle/Paddle/pull/60417)
- `base_commit` `e4b39bb56a4e55213383e96daf262f4f72c1811d`
- 合入日期 2023-12-29T07:40:45Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
