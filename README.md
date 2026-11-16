<div align="center">

# SWE-Frame

### Evaluating Coding Agents on Deep Learning Framework Engineering

**Real framework changes. Independent executable verification.**

[![Language](https://img.shields.io/badge/Language-Python-3776AB?style=flat&logo=python&logoColor=white)](tasks/)
[![Language](https://img.shields.io/badge/Language-C%2B%2B-00599C?style=flat&logo=cplusplus&logoColor=white)](tasks/)
[![License](https://img.shields.io/badge/License-MIT-007EC6?style=flat)](LICENSE)
[![Upstream](https://img.shields.io/badge/Upstream-PaddlePaddle%2Fcommunity-0096D6?style=flat)](https://github.com/PaddlePaddle/community)

</div>

> [!NOTE]
> **Data provenance and maintenance.** The related task data were migrated from the official [PaddlePaddle/community](https://github.com/PaddlePaddle/community) repository **solely to make repository maintenance more convenient**. This repository organizes the final 77-task SWE-Frame release and its evaluation results. The migration does not change the original provenance, contributor attribution, or applicable licensing of the materials.

## 🔎 Overview

**SWE-Frame** is an executable benchmark of **77 real-world engineering tasks** from [PaddlePaddle](https://github.com/PaddlePaddle/Paddle). It evaluates whether coding agents can implement framework changes that satisfy task-specific functional requirements while preserving existing behavior.

Deep learning frameworks connect public APIs to graph execution, automatic differentiation, native bindings, operators, kernels, and distributed runtime behavior. SWE-Frame brings these engineering requirements into repository-level patch evaluation: a successful submission must work in the corresponding historical codebase and pass independent executable checks.

## ✨ Highlights

- **Framework engineering tasks.** Coverage includes API behavior, Python–C++ bindings, operators and kernels, CUDA-related implementation, autograd, graph/runtime behavior, and distributed execution.
- **Executable qualification.** Tasks were constructed from a pool of more than 50,000 PaddlePaddle PRs. End-to-end oracle validation qualified 102 tasks; expert curation selected the final 77 to emphasize framework engineering breadth and substantive behavioral requirements.
- **Task-specific acceptance.** Each task provides a base revision, a developer-facing instruction, a reference patch, a test patch, an executable test entry point, and environment notes.
- **Controlled agent evaluation.** Eight models were evaluated on the same 77 tasks under a common agent scaffold and formal resource limits, with one submitted candidate per model–task pair.

## 🧠 What does SWE-Frame measure?

The evaluation unit is a complete engineering task: given the task instruction and the corresponding historical Paddle codebase, an agent submits a patch. Acceptance is determined by executable behavior rather than textual similarity to the reference implementation.

| Engineering dimension | Representative correctness requirements |
| --- | --- |
| 🐍 API and Python behavior | Argument handling, compatibility, serialization and public interface semantics |
| 🔗 Bindings and native integration | Consistency between Python interfaces and native implementation |
| 🧮 Operators and kernels | Shapes, dtypes, boundary cases and numerical behavior |
| ↩️ Automatic differentiation | Gradient semantics and forward/backward consistency |
| 🕸️ Graph and runtime | Tracing, graph execution, control flow and runtime state |
| 🌐 Distributed systems | Process orchestration, roles, communication and failure handling |

These dimensions describe framework-specific requirements and may overlap within a task. They support analysis of where agents succeed, where tasks remain unresolved, and how model success sets complement one another.

## 📐 Dataset at a glance

| Item | Value |
| --- | --- |
| Source repository | `PaddlePaddle/Paddle` |
| Final tasks | **77** |
| Evaluated models | **8** |
| Model–task evaluations | **616** |
| Primary metric | **pass@1** |
| Outcomes | **PASS / FAIL / Invalid Response** |
| Best single-model result | **50/77 (64.94%)** |
| Union of eight success sets | **55/77 (71.43%)** |
| Tasks unresolved by all eight models | **22** |

The union is an outcome-aware coverage upper bound, not a deployed model selector. The final task set is curated for framework engineering; it is not a random sample of all PaddlePaddle PRs.

<a id="artifacts"></a>

## 📦 Repository structure

```text
SWE-FRAME/
├── tasks/                 # 77 task packages
│   └── <task-directory>/
│       ├── instruction.md
│       ├── proposal.md
│       ├── README.md
│       ├── environment/README.md
│       ├── solution/code.patch
│       └── tests/
│           ├── test.patch
│           └── test.sh
├── LICENSE
└── README.md
```

Each task package contains a developer-facing instruction, source PR and base-commit metadata, environment notes, a reference patch, and executable acceptance tests. Browse [`tasks/`](tasks/) and read the individual task documents for reproduction details. The root `.git/` directory stores local version-control metadata.

**Visibility during generation.** The instruction and base-revision source form the agent input. Reference patches, evaluator tests, and provenance documents remain evaluator-side materials, even though they are distributed together in this research release.

<a id="quick-start"></a>

## 🚀 Quick start

Clone the repository and list the task packages:

```bash
git clone https://github.com/Echo-Nie/SWE-FRAME.git
cd SWE-FRAME
python -c "from pathlib import Path; tasks=sorted(p for p in Path('tasks').iterdir() if p.is_dir()); print(len(tasks)); print(tasks[0])"
```

Read a task's `instruction.md`, `README.md`, and `environment/README.md` before preparing its Paddle checkout. The base revision and environment requirements are task-specific. CPU execution is supported by many tasks; native compilation and GPU/CUDA requirements must be taken from the individual environment notes.

### 🛠️ Evaluate a candidate patch

1. Prepare an isolated Paddle checkout at the task's exact base commit.
2. Prepare the dependencies and Paddle build/install required by its environment notes.
3. Apply the evaluator's `tests/test.patch` and the submitted candidate patch.
4. Rebuild and install the candidate implementation when native sources change; load Python changes from that same candidate checkout.
5. From the Paddle checkout, execute the task package's test entry point:

```bash
# Example: run from the prepared Paddle checkout.
# Point this variable to the task package in your SWE-FRAME clone.
TASK_DIR=/absolute/path/to/SWE-FRAME/tasks/PaddlePaddle__Paddle-18687
bash "$TASK_DIR/tests/test.sh"
```

The test script runs the task's tests; checkout, patch replay, build, installation, and runtime selection belong to the evaluator. Native artifacts must match the base revision and candidate sources. Do not apply `solution/code.patch` when evaluating a model candidate.

### ✅ Validate the reference solution

Use a separate clean checkout. Apply `tests/test.patch` at the base revision to verify the target failure and applicable regression behavior; then apply `solution/code.patch`, perform the required build/install, and rerun the tests. **F2P** denotes target tests that change from failing to passing; **P2P** denotes applicable regression tests that remain passing.

<a id="results"></a>

## 📊 Results

The eight-model evaluation contains **310 PASS, 258 FAIL, and 48 Invalid Response** outcomes. The best single model solves **50 tasks**; the union solves **55**, while **22 tasks** remain unresolved by every evaluated model. Together, these results expose both persistent engineering challenges and complementary success sets.

| Model | PASS | FAIL | Invalid Response | pass@1 |
| --- | ---: | ---: | ---: | ---: |
| Claude Opus 5 | 50 | 27 | 0 | 64.94% |
| DeepSeek V4.1 Flash | 43 | 31 | 3 | 55.84% |
| MiMo V2.6 Flash | 42 | 28 | 7 | 54.55% |
| Grok 4.6 | 41 | 29 | 7 | 53.25% |
| Claude Opus 5.5 | 39 | 33 | 5 | 50.65% |
| Kimi K3 | 36 | 41 | 0 | 46.75% |
| GPT-5.6 Sol | 32 | 43 | 2 | 41.56% |
| GLM 5.3 | 27 | 26 | 24 | 35.06% |
| **Total** | **310** | **258** | **48** | **50.32%** |

For each model, `pass@1 = PASS / 77`; Invalid Response remains in the denominator. Conditional pass rate, when reported, is `PASS / (PASS + FAIL)`. The table preserves all three outcome classes. Results describe performance on this task set under the common evaluation configuration.

## 📜 License and acknowledgments

See [LICENSE](LICENSE) for the repository license. Paddle-derived code and patches retain their upstream licensing obligations; consult [PaddlePaddle's license](https://github.com/PaddlePaddle/Paddle/blob/develop/LICENSE) and the notices in individual files.

