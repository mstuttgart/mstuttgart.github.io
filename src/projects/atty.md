---
name: "Atty"
tag: "Python · CLI"
description: "Switch Alacritty color themes from the terminal or a script."
url: "https://github.com/mstuttgart/atty"
order: 10
image: "/covers/atty.svg"
alt: "Atty terminal prompt with two rows of palette swatches"
---

## Two ways to choose a theme

Run `atty` to choose a theme interactively. When you already know the name, pass it with `--theme` to skip the prompt. This makes the same command useful in a shell script.

## Configuration

Atty looks for the Alacritty configuration and themes under `~/.config/alacritty`. Use `--config` and `--theme_dir` to point it at a different setup.

[View Atty on PyPI](https://pypi.org/project/atty/)
