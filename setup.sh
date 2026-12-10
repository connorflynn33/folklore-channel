#!/bin/sh
# Run once from the repository root in a fresh workspace.
set -e
npm i
pip install --break-system-packages -q kokoro-onnx soundfile scipy pillow playwright
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -f kokoro.onnx ] || curl -fsSL -o kokoro.onnx $B/kokoro-v1.0.onnx
[ -f voices.bin ] || curl -fsSL -o voices.bin $B/voices-v1.0.bin
for d in episodes/*/; do ln -sfn ../../node_modules "$d/node_modules"; ln -sf ../../kokoro.onnx ../../voices.bin "$d"; done
