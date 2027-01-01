#!/bin/bash
set -e

export PYTHONPATH="test/legacy_test${PYTHONPATH:+:${PYTHONPATH}}"

python -m pytest -q test/legacy_test/test_diag_v2.py::TestDiagV2Op test/legacy_test/test_masked_fill.py::TestMaskedFillAPI test/legacy_test/test_diag_v2.py::TestDiagV2Op_ZeroSize test/legacy_test/test_masked_fill.py::TestMaskedFillAPI_ZeroSize2 test/legacy_test/test_masked_fill.py::TestMaskedFillAPI_ZeroSize
