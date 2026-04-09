# AI Adversarial Peer Review — Challenge 4.2

**MSS26 · Round 4: Mission Critical**

An AI-powered adversarial peer review dashboard analyzing a real space science paper.

🔗 **Live:** [https://pirru1004.github.io/challenge4.2](https://pirru1004.github.io/challenge4.2)

## Subject Paper

**Carbon-bearing Molecules in a Possible Hycean Atmosphere**
Madhusudhan et al. (2023) · arXiv:2309.05566 · *The Astrophysical Journal Letters*

## Weaknesses Identified

| # | Type | Finding |
|---|------|---------|
| 01 | Methodological | 1D vs 3D atmospheric modelling — systematic biases in retrieved abundances |
| 02 | Logical Gap | Over-interpreting DMS as a "biomarker" — marginal SNR, no abiotic pathway analysis |
| 03 | Missing Citations | NH₃ depletion attributed solely to Hycean hypothesis, ignoring photolysis alternatives |

## Features

- 🎭 **Glitch-animated header** with scanline & particle network background
- 🔗 **Bidirectional hover cross-links** — hover a review card to highlight the abstract passage and vice versa
- 🚶 **Scroll-triggered reveal animations** for each weakness card
- 📊 **Verdict scorecard** — recommendation, severity, confidence
- 📄 **Professional Reviewer 2 format** with suggestions and citations
- 📱 **Fully responsive**

## Stack

- Vanilla HTML, CSS, JavaScript
- GitHub Pages (deploy)

## Deploy

Push to `main` — GitHub Actions auto-deploys via `.github/workflows/deploy.yml`.
