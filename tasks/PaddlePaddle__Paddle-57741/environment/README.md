# 运行环境 · Task 5

- 基线提交 `f984ed1a56960aeee0059c67b965406984565356`
- Linux，Python 3.11，CPU
- 使用相应 Paddle 修订版的构建依赖，安装 NumPy 与 pytest。

在独立的 Paddle 检出目录应用待测改动，再应用 `tests/test.patch`。使用该修订版支持的 CMake 工具链构建 Paddle。仅 Python 有变动时，可复用同一基线的原生库，并同步当前检出的 Python 代码。测试前检查 `paddle.__file__` 指向当前构建。

`TASK` 为本任务包的绝对路径。在 Paddle 根目录执行以下命令。

```bash
set -e
export FLAGS_enable_new_ir_in_executor=1
export CUDA_VISIBLE_DEVICES=""
bash "$TASK/tests/test.sh"
```
