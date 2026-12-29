<h1 align="center">SWE-Frame: An Execution-Bound Benchmark for Deep Learning Framework Development</h1>

<p align="center">
  <a href="https://echo-nie.github.io/SWE-Frame/"><img alt="Homepage" src="https://img.shields.io/badge/Homepage-1769AA?style=flat&amp;logo=github&amp;logoColor=white"></a>
  <a href="https://huggingface.co/datasets/yuxuanie/SWE-Frame"><img alt="🤗 Hugging Face dataset" src="https://img.shields.io/badge/Hugging%20Face-Dataset-FFD21E?style=flat&amp;logo=huggingface"></a>
  <a href="https://github.com/PaddlePaddle/Paddle"><img alt="Framework | PaddlePaddle" src="https://img.shields.io/badge/Framework-PaddlePaddle-087F8C?style=flat&amp;logo=paddlepaddle&amp;logoColor=white"></a>
</p>

<p align="center">
  Yuxuan&nbsp;Nie<sup>1*</sup>, Zhongkai&nbsp;Sun<sup>2*</sup>, Zhuoxin&nbsp;Liu<sup>2</sup>, Xujun&nbsp;Chen<sup>7</sup>, Wenfei&nbsp;Qi<sup>4</sup>, Chuan&nbsp;Tian<sup>7</sup>,<br>
  Ziquan&nbsp;Wang<sup>3</sup>, Shun&nbsp;Liu<sup>7</sup>, Zheyu&nbsp;Zhang<sup>6</sup>, Guohao&nbsp;Yang<sup>8</sup>,<br>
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

SWE-Frame evaluates whether a coding agent can turn a framework development request into a patch that works in the required runtime. Each of the **53 tasks** pairs a Chinese instruction with the source tree at a specific PaddlePaddle commit. The evaluator holds back the reference patch and tests. Every task exposes a failure on the base revision and passes all checks with the reference implementation.

Across **530 attempts** by **10 models**, 499 produced valid submissions (94.15%) and **212 passed (40.00%)**. At least one model solved **39/53 tasks (73.58%)**.

![Framework contracts across APIs, runtime, and kernels](assets/overview.png)

## Task coverage

| Task numbers | Topic | Tasks | Share |
| ---: | --- | ---: | ---: |
| 1–14 | Graph Compiler & Runtime | 14 | 26.4% |
| 15–22 | Tensor & NN APIs | 8 | 15.1% |
| 23–29 | Compatibility & Bindings | 7 | 13.2% |
| 30–34 | Native Operators & Kernels | 5 | 9.4% |
| 35–40 | DataLoader & I/O | 6 | 11.3% |
| 41–46 | Zero-Size Semantics | 6 | 11.3% |
| 47–50 | Distributed & Launch | 4 | 7.5% |
| 51–53 | Optimizers & Schedulers | 3 | 5.7% |
| | **Total** | **53** | **100%** |

The task numbers match Figure 4 and Table 11 in the paper and the row order of the [Hugging Face dataset](https://huggingface.co/datasets/yuxuanie/SWE-Frame). Source directories use the upstream pull request identifier.

## Key findings

- **File coverage and correctness differ.** Of the 278 submissions touching every reference file, 140 fail. Another 74 pass despite omitting at least one reference file.
- **Tool use diverges after editing.** Before the first edit, unsuccessful runs average 0.7 fewer calls. After it, they average 29.1 more (task-clustered 95% CI [3.7, 57.1]).
- **Runtime requirements affect rankings.** Pass@1 drops from 44.4% on 18 standard CPU tasks to 37.7% on 35 specialized tasks. Spearman’s ρ = 0.851. DeepSeek-V4.1-Flash rises from rank 4.5 to 2, while Kimi K3 falls from 2 to 5. Ties share the average rank.

![Pass rates for overlapping runtime requirements and ranks across disjoint task groups](assets/runtime_rank_shift.png)

## Leaderboard

| Model | Provider | Pass | Valid | Pass@1 | Valid Rate | Cond. Pass@1 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| <img src="homepage/static/images/logo-claude.png" alt="" width="18"> Claude Opus 5 | Anthropic | 34 | 53 | 64.15% | 100.00% | 64.15% |
| <img src="homepage/static/images/logo-deepseek.png" alt="" width="18"> DeepSeek-V4.1-Flash | DeepSeek | 26 | 53 | 49.06% | 100.00% | 49.06% |
| <img src="homepage/static/images/logo-grok.png" alt="" width="18"> Grok 4.6 | SpaceXAI | 24 | 47 | 45.28% | 88.68% | 51.06% |
| <img src="homepage/static/images/logo-kimi.png" alt="" width="18"> Kimi K3 | Moonshot AI | 22 | 53 | 41.51% | 100.00% | 41.51% |
| <img src="homepage/static/images/logo-mimo.png" alt="" width="18"> MiMo-V2.6-Flash | Xiaomi | 22 | 53 | 41.51% | 100.00% | 41.51% |
| <img src="homepage/static/images/logo-chatgpt.png" alt="" width="18"> GPT-5.6 Sol | OpenAI | 18 | 52 | 33.96% | 98.11% | 34.62% |
| <img src="homepage/static/images/logo-minimax.png" alt="" width="18"> MiniMax-M3.1-Flash | MiniMax | 18 | 52 | 33.96% | 98.11% | 34.62% |
| <img src="homepage/static/images/logo-qwen.png" alt="" width="18"> Qwen3.8-Flash | Alibaba | 18 | 52 | 33.96% | 98.11% | 34.62% |
| <img src="homepage/static/images/logo-ernie.png" alt="" width="18"> ERNIE-5.5-Flash | Baidu | 16 | 53 | 30.19% | 100.00% | 30.19% |
| <img src="homepage/static/images/logo-glm.png" alt="" width="18"> GLM-5.3 | Zhipu AI | 14 | 31 | 26.42% | 58.49% | 45.16% |
| **Pooled** | | 212 | 499 | 40.00% | 94.15% | 42.48% |
| **10-Model Oracle** | | 39 | 53 | 73.58% | 100.00% | 73.58% |

Pass@1 uses all 53 tasks. Conditional Pass@1 uses valid submissions. The oracle counts a task once if any model solves it. It describes joint coverage across the same 10 models. All tasks have a valid submission from at least one model. [Download the table as an image](assets/leaderboard_table.png).

## Quick start

A task package contains `README.md` and `proposal.md` for provenance. Give the agent only `instruction.md` and a clean source snapshot at the pinned `base_commit`, without Git history. Keep `solution/code.patch`, `tests/test.patch`, `tests/test.sh`, and `environment/README.md` on the evaluator side. Run the reference, candidate, and unmodified base in separate checkouts. Use the same frozen checks for each.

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
@misc{nie2026sweframe,
  title  = {{SWE-Frame}: An Execution-Bound Benchmark for Deep Learning Framework Development},
  author = {Yuxuan Nie and Zhongkai Sun and Zhuoxin Liu and Xujun Chen and Wenfei Qi and Chuan Tian and Ziquan Wang and Shun Liu and Zheyu Zhang and Guohao Yang and Jun Zhang and Rui Xie and Wei Ye and Shikun Zhang},
  year   = {2026},
  url    = {https://echo-nie.github.io/SWE-Frame/}
}
```
