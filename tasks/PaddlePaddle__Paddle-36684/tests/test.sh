#!/usr/bin/env bash
set -euo pipefail
export CUDA_VISIBLE_DEVICES=""
td=$(mktemp -d)
cp python/paddle/fluid/tests/unittests/test_fleet_elastic_init.py python/paddle/fluid/tests/unittests/test_fleet_elastic_manager.py "$td/"
cd "$td"
python -m pytest -q test_fleet_elastic_init.py test_fleet_elastic_manager.py
