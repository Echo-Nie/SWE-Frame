#!/usr/bin/env bash
set -euo pipefail
export CUDA_VISIBLE_DEVICES=""
python -m pytest -q test/legacy_test/test_dropout_op.py::TestDropout1DFAPI test/legacy_test/test_dropout_op.py::TestDropout1DFAPIError test/legacy_test/test_dropout_op.py::TestDropOut1DWithProbTensor test/legacy_test/test_dropout_op.py::TestDropoutFAPI test/legacy_test/test_dropout_op.py::TestDropout2DFAPI test/legacy_test/test_dropout_op.py::TestDropout3DFAPI
