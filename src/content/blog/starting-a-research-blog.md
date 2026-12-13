---
title: "Starting a Research Blog: Notes, Math, and Paper Summaries"
description: "A lightweight workspace for organizing paper readings, spatial reasoning ideas, and daily engineering notes."
pubDate: 2026-12-13
category: "Research Log"
tags: ["VLM", "Workflow", "Notes"]
draft: true
---

Welcome to my research blog. I set up this space to keep structured summaries of papers I read, experiment logs, and technical notes from my PhD work in computer vision and vision-language models (VLMs).

> **Note for writing future posts:** Duplicate this Markdown file inside `src/content/blog/`, update the frontmatter (`title`, `description`, `pubDate`, `category`, `tags`), and push to `main`. Set `draft: true` while a post is still in progress.

## Supported Categories

Posts can be organized into four lightweight buckets:

| Category | Intended Content |
| :--- | :--- |
| `Paper Notes` | Structured breakdowns of CV / VLM / embodied AI papers |
| `Research Log` | Weekly progress, ablation reflections, and open questions |
| `Tech Notes` | PyTorch snippets, environment setup, and debugging checklists |
| `Thoughts` | Broader reading notes and research methodology |

## Math Equations (LaTeX / KaTeX)

Inline formulas such as $\mathbf{p}_i \in \mathbb{R}^3$ or attention scores $\alpha_{ij}$ render directly at build time. Block equations work out of the box as well:

$$
\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right) V
$$

For 3D spatial reasoning benchmarks, relative camera-frame transformations can be written cleanly as:

$$
\mathbf{x}_{\text{cam}} = R\,\mathbf{x}_{\text{world}} + \mathbf{t}, \quad R \in SO(3),\; \mathbf{t} \in \mathbb{R}^3
$$

## Code Snippets

Code blocks use build-time syntax highlighting with zero client-side JavaScript overhead:

```python
import torch

def cosine_similarity_matrix(image_embeds: torch.Tensor, text_embeds: torch.Tensor) -> torch.Tensor:
    image_norm = torch.nn.functional.normalize(image_embeds, dim=-1)
    text_norm = torch.nn.functional.normalize(text_embeds, dim=-1)
    return image_norm @ text_norm.T
```

## Paper Reading Template

When adding a new entry under `Paper Notes`, a concise structure helps keep notes searchable later:

1. **Core Question** — What gap or failure mode does the paper target?
2. **Method Summary** — Architecture, training objective, or data pipeline in 3–5 bullet points.
3. **Key Findings & Limitations** — What actually worked, and where does it break down?
4. **Connection to My Work** — How this relates to visual counting, spatial reasoning, or embodied AI.
