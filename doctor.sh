#!/bin/bash

echo "🔍 Running Mood Detector Doctor Check..."
echo

# Check Bun version
echo "📦 Checking Bun version..."
if ! command -v bun &> /dev/null; then
    echo "❌ Bun is not installed"
    exit 1
fi

BUN_VERSION=$(bun --version | sed 's/v//' | sed 's/bun //')
REQUIRED_VERSION="1.3.6"

# Compare versions (check if bun version is less than required)
if [ "$(printf '%s\n' "$REQUIRED_VERSION" "$BUN_VERSION" | sort -V | head -n1)" != "$REQUIRED_VERSION" ]; then
    echo "❌ Bun version is $BUN_VERSION, required >= $REQUIRED_VERSION"
    exit 1
fi
echo "✅ Bun version: $(bun --version)"

# Check Python3
echo
echo "🐍 Checking Python3..."
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 is not installed"
    exit 1
fi
echo "✅ Python3 found: $(python3 --version)"

# Check models directory
echo
echo "🤖 Checking models directory..."
if [ ! -d "models" ]; then
    echo "❌ Models directory does not exist"
    echo "   Run 'bun install-model' to download and convert the model"
    exit 1
fi
echo "✅ Models directory exists"

# Check model file
MODEL_FILE="models/emotion-fer.onnx"
if [ ! -f "$MODEL_FILE" ]; then
    echo "❌ Model file '$MODEL_FILE' does not exist"
    echo "   Run 'bun install-model' to download and convert the model"
    exit 1
fi
echo "✅ Model file exists: $MODEL_FILE"

echo
echo "🎉 All checks passed! Ready to detect moods."
echo