# SWE-Frame: An Execution-Bound Benchmark for Deep Learning Framework Development

Yuxuan Nie<sup>1*</sup>, Zhongkai Sun<sup>2*</sup>, Zhuoxin Liu<sup>2</sup>, Xujun Chen<sup>7</sup>, Wenfei Qi<sup>4</sup>, Chuan Tian<sup>7</sup>, Ziquan Wang<sup>3</sup>, Shun Liu<sup>7</sup>, Zheyu Zhang<sup>6</sup>, Guohao Yang<sup>8</sup>, Jun Zhang<sup>5</sup>, Rui Xie<sup>1†</sup>, Wei Ye<sup>1†</sup>, Shikun Zhang<sup>1†</sup>

<sup>1</sup>Peking University &nbsp; <sup>2</sup>Baidu Inc. &nbsp; <sup>3</sup>Beihang University &nbsp; <sup>4</sup>University of Southern California &nbsp; <sup>5</sup>Beyond.AI &nbsp; <sup>6</sup>Beijing Institute of Technology &nbsp; <sup>7</sup>Independent &nbsp; <sup>8</sup>University of Texas at San Antonio

<sup>*</sup> Equal contribution. &nbsp; <sup>†</sup> Corresponding authors.

[Project page](https://echo-nie.github.io/SWE-Frame/) &nbsp; [Hugging Face dataset](https://huggingface.co/datasets/yuxuanie/SWE-Frame) &nbsp; [Quick start](#quick-start)

## Overview

In AI infrastructure and layered systems software, source code, compiled binaries, and runtime context jointly determine program behavior. SWE-Frame uses PaddlePaddle, a production deep learning framework, to test how coding agents carry a request from a Python interface through native operators, graph compilers, and distributed runtimes.

The 53 tasks span 8 topics and 28 subtopics. Developers describe the requested behavior in Chinese, often mixing prose with English identifiers and code. On 17 tasks (32.1%), C++ or CUDA changes require a native rebuild. On 35 (66.0%), correctness depends on an execution mode, a device path, a loader worker, or a distributed process group.

We compare 18 single-process Standard CPU tasks with 35 Specialized tasks under the same scaffold, tools, and interaction budget. Across the ten models, Pass@1 falls from 44.4% to 37.7%. On Standard CPU tasks, successful and unsuccessful attempts make similar numbers of tool calls after editing. On Specialized tasks, the two groups diverge.

![How a change crosses Python interfaces, native operators, and runtime boundaries](assets/overview.png)

## Leaderboard

Each of 10 models receives one attempt per task through a standard API endpoint. Of 530 attempts, 499 yield valid patches (94.15%) and 212 pass (40.00% Pass@1). Among valid patches, 42.48% pass.

| Model | Provider | Pass | Valid | Pass@1 | Valid rate | Cond. Pass@1 | Total | USD/pass |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| <img src="homepage/static/images/logo-claude.png" width="18" alt=""> Claude Opus 5 | Anthropic | 34 | 53 | 64.15% | 100.00% | 64.15% | $325.58 | $9.58 |
| <img src="homepage/static/images/logo-deepseek.png" width="18" alt=""> DeepSeek-V4.1-Flash | DeepSeek | 26 | 53 | 49.06% | 100.00% | 49.06% | $7.25 | $0.28 |
| <img src="homepage/static/images/logo-grok.png" width="18" alt=""> Grok 4.6 | SpaceXAI | 24 | 47 | 45.28% | 88.68% | 51.06% | $164.27 | $6.84 |
| <img src="homepage/static/images/logo-kimi.png" width="18" alt=""> Kimi K3 | Moonshot AI | 22 | 53 | 41.51% | 100.00% | 41.51% | $192.66 | $8.76 |
| <img src="homepage/static/images/logo-mimo.png" width="18" alt=""> MiMo-V2.6-Flash | Xiaomi | 22 | 53 | 41.51% | 100.00% | 41.51% | $4.25 | $0.19 |
| <img src="homepage/static/images/logo-chatgpt.png" width="18" alt=""> GPT-5.6 Sol | OpenAI | 18 | 52 | 33.96% | 98.11% | 34.62% | $1,838.76 | $102.15 |
| <img src="homepage/static/images/logo-minimax.png" width="18" alt=""> MiniMax-M3.1-Flash | MiniMax | 18 | 52 | 33.96% | 98.11% | 34.62% | $24.24 | $1.35 |
| <img src="homepage/static/images/logo-qwen.png" width="18" alt=""> Qwen3.8-Flash | Alibaba | 18 | 52 | 33.96% | 98.11% | 34.62% | $47.24 | $2.62 |
| <img src="homepage/static/images/logo-ernie.png" width="18" alt=""> ERNIE-5.5-Flash | Baidu | 16 | 53 | 30.19% | 100.00% | 30.19% | $145.21 | $9.08 |
| <img src="homepage/static/images/logo-glm.png" width="18" alt=""> GLM-5.3 | Zhipu AI | 14 | 31 | 26.42% | 58.49% | 45.16% | $117.67 | $8.41 |

A valid patch contains a complete, nonempty change to production code, even if it fails to build. Pass@1 and valid rate use all 53 attempts per model. Conditional Pass@1 uses only valid patches. Costs apply public API rates to recorded tokens across all attempts. Only reported cache hits receive the read rate. The estimates are conservative for ERNIE and Qwen. The GPT-5.6 Sol estimate excludes cache discounts and is an upper bound.

At least one model solves 39/53 tasks (73.58% oracle coverage). The 53 tasks split into 14 unsolved (0/10), 31 solved by some models (1–9/10), and 8 solved by all (10/10).

## Key findings

**File coverage and correctness.** Of 278 valid patches that touch every reference file, 140 fail and 49.6% pass. Conversely, 74 of the 212 passing patches (34.9%) omit at least one reference file.

**Cost and accuracy.** The cost–accuracy frontier runs from MiMo-V2.6-Flash ($0.19 per solved task) through DeepSeek-V4.1-Flash ($0.28) to Claude Opus 5 ($9.58).

**The gap opens after the first edit.** Before the first edit, passing and failing patches average 65.8 vs. 65.1 tool calls (difference −0.7, not significant). Afterward, they average 73.0 vs. 102.0 (+29.1&#42;, task-clustered 95% confidence interval [3.7, 57.1]). The gap after editing is −2.5 calls on Standard CPU tasks, +44.1 on Specialized tasks, and +63.9 on device paths. Differences use unrounded means, with passing attempts as the baseline.

**Runtime changes the ranking.** Pass@1 falls to 30.0% on 11 device-path tasks and 12.5% on 4 distributed tasks. Despite a rank correlation of ρ = 0.851 between Standard CPU and Specialized tasks, Kimi K3 drops from 55.6% to 34.3% while DeepSeek-V4.1-Flash rises from 44.4% to 51.4%. On the 28 specialized tasks outside distributed and loader-worker settings, DeepSeek leads Kimi by 16 to 9 (exact McNemar p = 0.016). Across the two runtime groups, their relative advantage shifts by 28.3 percentage points (permutation p = 0.039).

![Execution requirements and model ranks on Standard CPU and Specialized tasks](assets/runtime_rank_shift.png)

## Task packages

The agent sees only a source snapshot without Git history and the Chinese instruction. The evaluator keeps the reference patch, tests, and environment specification separate. A task enters the benchmark when the base fails the new checks, passes the regression checks, and the reference passes both.

A patch must implement the requested behavior (C1), preserve existing behavior (C2), build and load the intended implementation (C3), and pass in the required runtime (C4).

Table 7 specifies the access boundary. Each directory under `tasks/PaddlePaddle__Paddle-<PR>/` contains seven files. Use the `base_commit` recorded in `README.md` to prepare the source snapshot separately. Keep `README.md` and `proposal.md` outside the agent workspace.

| Package item | Access | Format and purpose |
| --- | --- | --- |
| Base snapshot | Agent-visible | Editable source tree at the pinned commit, without upstream history |
| `instruction.md` | Agent-visible | Chinese request and acceptance criteria |
| `solution/code.patch` | Evaluator-held | Reference implementation as a Git diff |
| `tests/test.patch` | Evaluator-held | Frozen behavioral and regression checks as a Git diff |
| `tests/test.sh` | Evaluator-held | Bash entry point for the selected checks |
| `environment/README.md` | Evaluator-held | Build, dependency, and device requirements in Markdown |

### Task index

Task numbers follow Table 12. Within each row, PR numbers follow the same order as the task IDs.

| Tasks | Topic | Count | Share | PR numbers in task order |
| ---: | --- | ---: | ---: | --- |
| 1–14 | Graph Compiler & Runtime | 14 | 26.4% | 50086, 52948, 53534, 60808, 57741, 59348, 59910, 58219, 58343, 62012, 64323, 71747, 73329, 71525 |
| 15–22 | Tensor & NN APIs | 8 | 15.1% | 58323, 59383, 59973, 59715, 64519, 74444, 79275, 79310 |
| 23–29 | Compatibility & Bindings | 7 | 13.2% | 59374, 74491, 78301, 77064, 78138, 76522, 78104 |
| 30–34 | Native Operators & Kernels | 5 | 9.4% | 59847, 77495, 64320, 68432, 56135 |
| 35–40 | DataLoader & I/O | 6 | 11.3% | 27247, 41202, 65724, 78452, 78932, 79268 |
| 41–46 | Zero-Size Semantics | 6 | 11.3% | 73570, 73702, 73691, 73821, 73854, 73880 |
| 47–50 | Distributed & Launch | 4 | 7.5% | 18687, 36684, 55890, 60417 |
| 51–53 | Optimizers & Schedulers | 3 | 5.7% | 60346, 78570, 79197 |

## Quick start

For [Task 1](tasks/PaddlePaddle__Paddle-50086/), prepare a fresh checkout and apply the reference implementation and tests.

```bash
git clone https://github.com/Echo-Nie/SWE-Frame.git
export TASK="$PWD/SWE-Frame/tasks/PaddlePaddle__Paddle-50086"
cat "$TASK/instruction.md" "$TASK/environment/README.md"
git clone https://github.com/PaddlePaddle/Paddle.git
cd Paddle
git switch --detach fe811625db37300f74064a52e80c130d7ae347ed
git apply "$TASK/solution/code.patch"
git apply "$TASK/tests/test.patch"
```

Build and install this checkout in the [Task 1 environment](tasks/PaddlePaddle__Paddle-50086/environment/README.md) before running the test. Confirm that the imported Paddle module comes from that build.

```bash
python -c 'import paddle; print(paddle.__file__)'
bash "$TASK/tests/test.sh"
```

To evaluate a candidate, substitute its production changes for the reference patch in a fresh checkout. Restore any files targeted by the evaluation tests to their base state before installing the frozen tests. Follow each package’s environment instructions for its precise test entry point. A correct patch passes both the new checks and the regression tests.

## License

PaddlePaddle code and material from [PaddlePaddle/community](https://github.com/PaddlePaddle/community/tree/master/swe-frame/tasks) retain their upstream terms, including Apache-2.0. The SWE-Frame benchmark and scripts are available under the MIT License.

## Acknowledgements

We thank our friends from the PaddlePaddle open-source community, Xujun Chen, Wenfei Qi, Chuan Tian, Ziquan Wang, Shun Liu, Zheyu Zhang, Guohao Yang, Zhuoxin Liu, and Jun Zhang. Their firsthand experience with framework development and their practical advice helped us turn real engineering tasks into an executable benchmark.

We are especially grateful to our advisors, Rui Xie, Wei Ye, and Shikun Zhang, for their guidance and support throughout this work. Our discussions with them shaped the research questions, the design of SWE-Frame, and how we present our findings.

## BibTeX

```bibtex
@article{nie2026sweframe,
  title   = {{SWE-Frame: An Execution-Bound Benchmark for Deep Learning Framework Development}},
  author  = {Yuxuan Nie and Zhongkai Sun and Zhuoxin Liu and Xujun Chen and Wenfei Qi and Chuan Tian and Ziquan Wang and Shun Liu and Zheyu Zhang and Guohao Yang and Jun Zhang and Rui Xie and Wei Ye and Shikun Zhang},
  journal = {arXiv preprint},
  year    = {2026},
  url     = {https://echo-nie.github.io/SWE-Frame/}
}
```
