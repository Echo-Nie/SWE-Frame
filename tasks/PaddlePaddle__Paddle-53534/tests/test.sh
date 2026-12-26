#!/usr/bin/env bash
set -euo pipefail
export CUDA_VISIBLE_DEVICES=""
python -m pytest -q test/dygraph_to_static/test_to_tensor.py::TestStatic test/dygraph_to_static/test_to_tensor.py::TestToTensorReturnVal
