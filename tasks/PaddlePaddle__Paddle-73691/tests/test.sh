#!/bin/bash
set -e

# Resolve repository root directory
REPO_ROOT="$(git rev-parse --show-toplevel)"

# Add repo root and test/legacy_test to PYTHONPATH
export PYTHONPATH="${REPO_ROOT}:${REPO_ROOT}/test/legacy_test:${PYTHONPATH:-}"

python -m pytest -q test/legacy_test/test_functional_conv1d.py::TestFunctionalConv1DError test/legacy_test/test_functional_conv2d.py::TestFunctionalConv2DError test/legacy_test/test_functional_conv3d.py::TestFunctionalConv3DError test/legacy_test/test_functional_conv1d.py::TestFunctionalConv1D_ZeroSize test/legacy_test/test_functional_conv2d.py::TestFunctionalConv2D_ZeroSize test/legacy_test/test_functional_conv3d.py::TestFunctionalConv3D_ZeroSize2 test/legacy_test/test_functional_conv3d.py::TestFunctionalConv3D_ZeroSize
