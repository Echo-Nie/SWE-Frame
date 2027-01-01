#!/usr/bin/env bash
set -euo pipefail
export CUDA_VISIBLE_DEVICES=""
python -m pytest -q test/legacy_test/test_api_compatibility_part2.py::TestFlexAttentionMasksAPI test/legacy_test/test_api_compatibility_part2.py::TestBlockDiagAPI
