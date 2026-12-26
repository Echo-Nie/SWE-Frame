# 运行环境 · Task 48

- 基线提交 `9a9345fa4dc77be655811d8e484b99cb9ff5f356`
- Linux，Python 3.10，CPU
- 使用相应 Paddle 修订版的构建依赖，安装 NumPy 与 pytest。

在独立的 Paddle 检出目录应用待测改动，再应用 `tests/test.patch`。使用该修订版支持的 CMake 工具链构建 Paddle。仅 Python 有变动时，可复用同一基线的原生库，并同步当前检出的 Python 代码。测试前检查 `paddle.__file__` 指向当前构建。

`TASK` 为本任务包的绝对路径。在 Paddle 根目录执行以下命令。

```bash
set -e
export CUDA_VISIBLE_DEVICES=""
bash "$TASK/tests/test.sh"
```
