#!/bin/bash
set -e

# Resolve repository root directory
REPO_ROOT="$(git rev-parse --show-toplevel)"

# Add repo root and test/legacy_test to PYTHONPATH
export PYTHONPATH="${REPO_ROOT}:${REPO_ROOT}/test/legacy_test:${PYTHONPATH:-}"

python -m pytest -q test/legacy_test/test_pad_op.py::TestPadOp test/legacy_test/test_pad_op.py::TestPadOp_ZeroSize2 test/legacy_test/test_pad3d_op.py::TestPad3dOp_ZeroSize_Circular test/legacy_test/test_pad3d_op.py::TestPad3dOp_ZeroSize_Replicate test/legacy_test/test_pad_op.py::TestPadOp_ZeroSize
