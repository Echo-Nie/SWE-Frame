# Task 48 · 支持 Fleet 弹性训练按节点范围扩缩容

Fleet 弹性训练需要接受节点数量范围，并在节点加入或退出后更新训练所需的主机、rank 和 endpoint 信息。

## 任务来源

- 主题 Distributed & Launch / Launch
- 来源 [PaddlePaddle/Paddle #36684](https://github.com/PaddlePaddle/Paddle/pull/36684)
- `base_commit` `9a9345fa4dc77be655811d8e484b99cb9ff5f356`
- 合入日期 2021-11-11T06:27:42Z

## 验收

[指令](instruction.md) 定义变更范围。使用 [运行环境](environment/README.md) 中的入口执行冻结测试。基线应暴露待修复的行为，参考实现与合格的候选须通过全部检查。
