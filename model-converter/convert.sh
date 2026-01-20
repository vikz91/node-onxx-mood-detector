#!/bin/bash
set -euo pipefail

# Build the image and run the conversion with hardcoded inputs.
docker build -t onnx-model-converter -f ./Dockerfile .

docker run --rm \
  -e SOURCE_MODEL_URL="Tanneru/Facial-Emotion-Detection-FER-RAFDB-AffectNet-BEIT-Large" \
  -e TASK="image-classification" \
  -e DESTINATION_MODEL_NAME="emotion-fer.onnx" \
  -v /Users/vikz91/Projects/learn/onnx/models:/app/models \
  onnx-model-converter

