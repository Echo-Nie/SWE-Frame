#!/usr/bin/env bash
set -euo pipefail
export CUDA_VISIBLE_DEVICES=""
python -m pytest -q test/legacy_test/test_tensor_requires_grad.py test/legacy_test/test_pass_stop_gradient.py::TestStopGradient
