<h1 align="center">SWE-Frame: Benchmarking Coding Agents on Deep Learning Framework Development</h1>

<p align="center">
  <a href="https://echo-nie.github.io/SWE-Frame/"><img alt="Homepage" src="https://img.shields.io/badge/Homepage-1769AA?style=flat&amp;logo=github&amp;logoColor=white"></a>
  <a href="https://huggingface.co/datasets/yuxuanie/SWE-Frame"><img alt="🤗 Hugging Face dataset" src="https://img.shields.io/badge/Hugging%20Face-Dataset-FFD21E?style=flat&amp;logo=huggingface"></a>
  <img alt="arXiv | Coming Soon" src="https://img.shields.io/badge/arXiv-Coming%20Soon-B31B1B?style=flat&amp;logo=arxiv&amp;logoColor=white">
  <a href="https://github.com/PaddlePaddle/Paddle"><img alt="Framework | PaddlePaddle" src="https://img.shields.io/badge/Framework-PaddlePaddle-087F8C?style=flat&amp;logo=paddlepaddle&amp;logoColor=white"></a>
</p>

<p align="center">
  Yuxuan&nbsp;Nie<sup>1*</sup>, Zhongkai&nbsp;Sun<sup>2*</sup>, Xujun&nbsp;Chen<sup>7</sup>, Wenfei&nbsp;Qi<sup>4</sup>, Chuan&nbsp;Tian<sup>7</sup>,<br>
  Ziquan&nbsp;Wang<sup>3</sup>, Shun&nbsp;Liu<sup>7</sup>, Zheyu&nbsp;Zhang<sup>6</sup>, Guohao&nbsp;Yang<sup>8</sup>, Zhuoxin&nbsp;Liu<sup>2</sup>,<br>
  Jun&nbsp;Zhang<sup>5</sup>, Rui&nbsp;Xie<sup>1†</sup>, Wei&nbsp;Ye<sup>1†</sup>, Shikun&nbsp;Zhang<sup>1†</sup>
</p>

<p align="center">
  <sup>1</sup>Peking University &nbsp;·&nbsp; <sup>2</sup>Baidu Inc. &nbsp;·&nbsp; <sup>3</sup>Beihang University &nbsp;·&nbsp; <sup>4</sup>University of Southern California<br>
  <sup>5</sup>Beyond.AI &nbsp;·&nbsp; <sup>6</sup>Beijing Institute of Technology &nbsp;·&nbsp; <sup>7</sup>Independent &nbsp;·&nbsp; <sup>8</sup>University of Texas at San Antonio
</p>

<p align="center"><sup>*</sup> Equal contribution. &nbsp; <sup>†</sup> Corresponding authors.</p>

<p align="center">
  <a href="tasks/">Browse tasks</a> &nbsp;·&nbsp;
  <a href="#quick-start">Quick start</a> &nbsp;·&nbsp;
  <a href="#key-findings">Key findings</a> &nbsp;·&nbsp;
  <a href="#leaderboard">Leaderboard</a> &nbsp;·&nbsp;
  <a href="#acknowledgements">Acknowledgements</a>
</p>

## Overview

**SWE-Frame** tests coding agents on **77 real development tasks** from [PaddlePaddle](https://github.com/PaddlePaddle/Paddle). Each agent receives a developer request and a snapshot of the codebase at the original base commit. The evaluator applies the submitted patch and checks its behavior.

A request to [support complex gradients for sparse tensors](tasks/PaddlePaddle__Paddle-68432/instruction.md) can require coordinated changes to Python APIs, native kernels, and automatic differentiation. Other tasks exercise graph execution, runtime state, and communication between processes.

<p align="center">
  <img src="assets/overview.png" width="100%" alt="A development request crosses Python APIs, bindings, C++ operators, CPU and CUDA kernels, gradients, and distributed execution. The evaluator checks target behavior, regressions, the build, and the runtime.">
</p>

### Four Joint Resolution Criteria

A task is resolved only when the candidate satisfies all four conditions.

- **C1 · Requested behavior.** Frozen fail-to-pass (F2P) checks fail on the base revision and pass with the candidate.
- **C2 · Regression protection.** Pass-to-pass (P2P) checks preserve existing behavior across both revisions.
- **C3 · Build and load.** The evaluator independently rebuilds the patched source and loads the candidate runtime.
- **C4 · Intended runtime.** Checks exercise the device, execution mode, or process configuration specified by the task.

<details>
<summary><strong>Task selection and engineering dimensions</strong></summary>

From more than 50,000 upstream pull requests, 102 workflows passed end-to-end oracle validation. Domain reviewers selected 77 tasks for their framework-level requirements. These tasks form a curated benchmark and can span multiple dimensions.

| Engineering dimension | What the checks exercise |
| --- | --- |
| Python APIs | Argument handling, compatibility, serialization, and public interface semantics |
| Bindings and native integration | Agreement between Python interfaces and C++ implementations |
| Operators and kernels | Shapes, dtypes, boundary cases, and numerical behavior |
| Automatic differentiation | Gradient semantics and forward/backward consistency |
| Graphs and runtimes | Tracing, graph execution, control flow, and runtime state |
| Distributed systems | Process orchestration, roles, communication, and failure handling |

</details>

## Key Findings

Eight models made **616 attempts** under the same agent scaffold and resource limits, one attempt per model per task.

- **Finding the files is only the first step.** Of 382 patches that touched every reference file, **149 (39.0%)** failed. Another 77 patches passed with only partial file overlap.
- **Multiprocessing tasks differ sharply.** Agents solved **15/24 (62.50%)** DataLoader worker attempts and **0/56 (0.00%)** distributed attempts. On [pipeline synchronization](tasks/PaddlePaddle__Paddle-55890/instruction.md), all eight patches touched every reference file, yet seven missed the required communication counts.
- **Rankings change with the runtime.** Claude Opus 5.5 moved from a tie for last on 32 standard CPU tasks to second on 45 specialized runtime tasks. MiMo V2.6 Flash moved from a tie for first to fifth.
- **Task selection changes the headline score.** Keeping only the 32 standard CPU tasks raises pooled Pass@1 from **50.32% to 60.55%** (+10.22 percentage points before rounding).

<a id="results"></a>

## Leaderboard

**310 PASS · 258 FAIL · 48 Invalid Response** across all attempts. Claude Opus 5 led with **50/77 (64.94%)**. At least one model solved 55 tasks (71.43%), leaving 22 unsolved. The union is a retrospective upper bound on what a selector could solve given all eight outcomes per task.

<p align="center">
  <a href="assets/leaderboard_table.png"><img src="assets/leaderboard_table.png" width="100%" alt="Table 4. Pass@1 for Claude Opus 5, DeepSeek V4.1 Flash, MiMo V2.6 Flash, Grok 4.6, Claude Opus 5.5, Kimi K3, GPT-5.6 Sol, and GLM 5.3 was 64.94%, 55.84%, 54.55%, 53.25%, 50.65%, 46.75%, 41.56%, and 35.06%, respectively."></a>
</p>

**Pass@1** is `PASS / 77` for each model, including invalid responses in the denominator. **Conditional pass rate** is `PASS / (PASS + FAIL)`. The table reports Wilson 95% confidence intervals for Pass@1.

<details>
<summary><strong>Explore the rankings by runtime</strong> · 32 standard CPU tasks vs. 45 specialized runtime tasks</summary>

<p align="center">
  <a href="assets/runtime_rank_shift.png"><img src="assets/runtime_rank_shift.png" width="100%" alt="Model Pass@1 across five runtime dimensions and ranks by runtime group. Claude Opus 5.5 moves from rank 7.5 to 2, while MiMo V2.6 Flash moves from 2 to 5."></a>
</p>

The heatmap shows Pass@1 within each task group. **Dist+W** combines distributed and DataLoader worker tasks. The chart on the right assigns tied models their average rank.

</details>

<a id="artifacts"></a>

## Repository structure

```text
SWE-Frame/
├── assets/                # README figures
├── homepage/              # GitHub Pages site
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

Browse [`tasks/`](tasks/) for the developer instructions, source PRs, base commits, environment notes, reference patches, and executable acceptance tests. The root `.git/` directory stores local version-control metadata.

**Visibility during generation.** Give the agent only the instruction and the base-revision source snapshot. Keep reference patches, evaluator tests, and provenance documents separate from the agent workspace, even though the release distributes them together.

## Quick start

Clone the repository, list the task packages, and select the [parameter-server launcher example](tasks/PaddlePaddle__Paddle-18687/).

```bash
git clone https://github.com/Echo-Nie/SWE-Frame.git
cd SWE-Frame
python -c "from pathlib import Path; tasks=sorted(p for p in Path('tasks').iterdir() if p.is_dir()); print(len(tasks)); print(tasks[0])"
export TASK_DIR="$PWD/tasks/PaddlePaddle__Paddle-18687"
```

Read the task's [instruction](tasks/PaddlePaddle__Paddle-18687/instruction.md), [base revision and metadata](tasks/PaddlePaddle__Paddle-18687/README.md), and [environment notes](tasks/PaddlePaddle__Paddle-18687/environment/README.md) before preparing Paddle. Many tasks support CPU execution. Check each task's notes for native compilation and GPU/CUDA requirements.

### Evaluate a candidate patch

1. Prepare an isolated Paddle checkout at the task's exact base commit.
2. Install the dependencies and prepare the Paddle build specified in the environment notes.
3. Apply `tests/test.patch` and the submitted candidate patch to the checkout. Keep `solution/code.patch` out of candidate evaluation.
4. To reproduce the benchmark, rebuild and install Paddle from the patched checkout, then load Python changes from that same checkout. Never reuse native artifacts from a different base revision or candidate.
5. From the **prepared Paddle checkout**, run the task entry point in the same shell.

```bash
bash "$TASK_DIR/tests/test.sh"
```

The entry point runs the tests. The evaluator handles checkout, patch replay, build, installation, and runtime selection.

### Validate the reference solution

Use a separate clean checkout at the base revision. Apply `tests/test.patch` and verify that the target checks fail while regression checks pass. Then apply `solution/code.patch`, perform the required build and installation, and rerun the same entry point. Target checks should now pass (F2P) and regression checks should still pass (P2P).

## Acknowledgements

We thank our friends from the PaddlePaddle open-source community, Xujun Chen, Wenfei Qi, Chuan Tian, Ziquan Wang, Shun Liu, Zheyu Zhang, Guohao Yang, Zhuoxin Liu, and Jun Zhang. Their firsthand experience with framework development and their practical advice helped us turn real engineering tasks into an executable benchmark.

We are especially grateful to our advisors, Rui Xie, Wei Ye, and Shikun Zhang, for their guidance and support throughout this work. Our discussions with them shaped the research questions, the design of SWE-Frame, and how we present our findings.
