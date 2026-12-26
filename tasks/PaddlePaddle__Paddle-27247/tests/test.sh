#!/usr/bin/env bash
set -euo pipefail
export CUDA_VISIBLE_DEVICES=""
td=$(mktemp -d)
cp python/paddle/fluid/tests/unittests/test_imperative_data_loader_process.py python/paddle/fluid/tests/unittests/test_multiprocess_dataloader_exception.py "$td/"
cd "$td"
python -m pytest -q test_imperative_data_loader_process.py test_multiprocess_dataloader_exception.py
