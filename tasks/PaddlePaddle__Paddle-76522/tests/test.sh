#!/usr/bin/env bash
set -euo pipefail
export CUDA_VISIBLE_DEVICES=""
python -m pytest -q test/compat/test_torch_proxy.py
