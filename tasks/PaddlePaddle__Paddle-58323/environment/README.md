# 运行环境 · Task 15

- 基线提交 `431a0d53bd1578385ebcd3021f08d88ed6f75c70`
- Linux，Python 3.11，CPU
- 使用相应 Paddle 修订版的构建依赖，安装 NumPy 与 pytest，另需 `parameterized`。

在独立的 Paddle 检出目录应用待测改动，再应用 `tests/test.patch`。使用该修订版支持的 CMake 工具链构建 Paddle。仅 Python 有变动时，可复用同一基线的原生库，并同步当前检出的 Python 代码。测试前检查 `paddle.__file__` 指向当前构建。

`TASK` 为本任务包的绝对路径。本题使用两个测试模块各自的原生入口。请依次执行下列命令，以覆盖模块初始化逻辑。

```bash
set -e
export CUDA_VISIBLE_DEVICES=""
python test/legacy_test/test_reshape_op.py
python test/legacy_test/test_atleast_nd.py
```
