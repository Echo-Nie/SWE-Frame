#!/usr/bin/env bash
set -euo pipefail
export CUDA_VISIBLE_DEVICES=""
python -m pytest -q test/swe_paddle/test_pr18687_cpu.py
