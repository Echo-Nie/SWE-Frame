#!/usr/bin/env bash
set -euo pipefail
export CUDA_VISIBLE_DEVICES=""
python -m pytest -q test/legacy_test/test_cuda_unittest.py::TestDeviceDvice::test_device_device test/legacy_test/test_cuda_unittest.py::TestDeviceDvice::test_cpu_tensor_place_conversion
