#!/bin/bash
# Running conversion from a Hugging Face model to ONNX format using Optimum CLI
echo "🔄 Converting model to ONNX format..."

# Use environment variables with defaults
SOURCE_MODEL_URL=${SOURCE_MODEL_URL:-"Tanneru/Facial-Emotion-Detection-FER-RAFDB-AffectNet-BEIT-Large"}
TASK=${TASK:-"image-classification"}
DESTINATION_MODEL_NAME=${DESTINATION_MODEL_NAME:-"emotion-fer.onnx"}

echo "📥 Model: $SOURCE_MODEL_URL"
echo "🎯 Task: $TASK"
echo "💾 Output: $DESTINATION_MODEL_NAME"

mkdir -p models

optimum-cli export onnx \
    --model ${SOURCE_MODEL_URL} \
    --task ${TASK} \
    onnx-export

# Debug: Check if model was created
ls -lah /app/models/ || echo "Models directory not found"

# Move the exported model using the destination name
mv onnx-export/model.onnx models/${DESTINATION_MODEL_NAME}

echo "✅ Model conversion complete: models/${DESTINATION_MODEL_NAME}"
echo "⚖️ Model size: $(du -sh models/${DESTINATION_MODEL_NAME} | awk '{print $1}')"
echo "🧹 Cleaning up..."
rm -rf onnx-export
echo "✅ Cleanup complete"