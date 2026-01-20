# Mood Detector - Facial Emotion Recognition

A TypeScript-based facial emotion detection system using ONNX Runtime and Vision Transformer models. This project detects emotions from facial images using a pre-trained ONNX model.

## 📋 Description

This project provides a command-line tool and library for detecting emotions in facial images. It uses:
- **ONNX Runtime** for efficient model inference
- **Sharp** for image processing
- **Bun** as the JavaScript runtime
- A pre-trained Vision Transformer model for emotion classification

The model can detect 7 emotions:
- 😠 Angry
- 🤢 Disgust
- 😨 Fear
- 😊 Happy
- 😢 Sad
- 😲 Surprise
- 😐 Neutral

## 🛠️ Prerequisites

Before running this project, ensure you have the following installed:

### Required
- **Bun** >= 1.3.6 ([Install Bun](https://bun.sh))
- **Python 3** (for model conversion)
- **Docker** (for model conversion via Docker)

### Verify Prerequisites

Run the doctor script to check your environment:

```bash
bun run doctor
```

This will verify:
- ✅ Bun version (>= 1.3.6)
- ✅ Python3 installation
- ✅ Models directory existence
- ✅ Model file presence

## 📦 Installation

1. **Clone the repository** (or navigate to the project directory)

2. **Install dependencies**:

```bash
bun install
```

This will install:
- `onnxruntime-node` - ONNX Runtime for Node.js/Bun
- `sharp` - High-performance image processing
- `yargs` - Command-line argument parsing
- TypeScript and type definitions

## 🤖 Model Conversion

The emotion detection model needs to be downloaded and converted from Hugging Face to ONNX format.

### Option 1: Using npm script (Recommended)

```bash
bun run install-model
```

This script will:
1. Build a Docker image with the conversion tools
2. Download the model from Hugging Face
3. Convert it to ONNX format
4. Save it to `models/emotion-fer.onnx`

### Option 2: Manual Docker conversion

If you need to customize the conversion:

```bash
cd model-converter
docker build -t onnx-model-converter -f ./Dockerfile .
docker run --rm \
  -e SOURCE_MODEL_URL="Tanneru/Facial-Emotion-Detection-FER-RAFDB-AffectNet-BEIT-Large" \
  -e TASK="image-classification" \
  -e DESTINATION_MODEL_NAME="emotion-fer.onnx" \
  -v $(pwd)/../models:/app/models \
  onnx-model-converter
```

### Model Information

- **Source Model**: `Tanneru/Facial-Emotion-Detection-FER-RAFDB-AffectNet-BEIT-Large`
- **Task**: Image Classification
- **Output**: `models/emotion-fer.onnx`
- **Input Size**: 224×224 RGB images

## 🚀 Usage

### Command Line

#### From file path:

```bash
bun start test-data/happy.png
```

Output:
```
🧠 Emotion Detected:
   → happy
```

#### From stdin (pipe image):

```bash
cat test-data/sad.png | bun start
```

#### With Docker:

```bash
# Build the Docker image
bun run docker:build

# Run with an image file
bun run docker:run test-data/happy.png

# Run with piped input
bun run docker:test
```

### Programmatic Usage

```typescript
import { predictEmotion } from "./lib";

// From file path
const result = await predictEmotion("path/to/image.jpg");
console.log(result.emotion); // "happy"
console.log(result.confidence); // 0.95

// From Buffer
const imageBuffer = fs.readFileSync("path/to/image.jpg");
const result = await predictEmotion(imageBuffer);
```

### API Reference

#### `predictEmotion(imageInput: string | Buffer): Promise<EmotionResult>`

Predicts the emotion in an image.

**Parameters:**
- `imageInput`: File path (string) or image buffer (Buffer)

**Returns:**
```typescript
interface EmotionResult {
  emotion: string;      // One of: "angry", "disgust", "fear", "happy", "sad", "surprise", "neutral"
  confidence: number;   // Confidence score (0-1)
}
```

**Example:**
```typescript
const result = await predictEmotion("face.jpg");
console.log(`Detected: ${result.emotion} (${(result.confidence * 100).toFixed(1)}% confidence)`);
```

## 🧪 Testing

Run the test suite:

```bash
# Run doctor check + tests
bun test

# Run tests only
bun run test
```

The test script will:
1. Run the doctor check (verify prerequisites)
2. Process all images in `test-data/`
3. Generate results in `mood-result.txt`

## 🐳 Docker Usage

### Build the image:

```bash
bun run docker:build
# or
docker build -t mood-detector .
```

### Run inference:

```bash
# With file path
bun run docker:run test-data/happy.png

# With stdin
cat test-data/angry.png | docker run -i -v $PWD/models:/app/models mood-detector

# Direct docker command
docker run -i -v $PWD/models:/app/models mood-detector < test-data/happy.png
```

**Note**: The `-v $PWD/models:/app/models` flag mounts your local `models/` directory into the container so it can access the ONNX model file.

## 📁 Project Structure

```
.
├── src/
│   ├── index.ts          # CLI entry point
│   ├── lib.ts            # Core emotion detection library
│   ├── test.ts           # Test script
│   └── labels.json       # Emotion labels
├── models/               # ONNX model files (generated)
│   └── emotion-fer.onnx
├── test-data/            # Test images
│   ├── happy.png
│   ├── sad.png
│   └── angry.png
├── model-converter/      # Model conversion tools
│   ├── Dockerfile
│   ├── convert.sh
│   └── runner.sh
├── Dockerfile            # Runtime Docker image
├── doctor.sh             # Environment check script
├── package.json
└── tsconfig.json
```

## 🔧 Development

### TypeScript

The project uses TypeScript with strict mode enabled. Configuration is in `tsconfig.json`.

### Scripts

- `bun start` - Run the CLI
- `bun test` - Run tests (includes doctor check)
- `bun run doctor` - Run environment check
- `bun run install-model` - Download and convert model
- `bun run docker:build` - Build Docker image
- `bun run docker:run` - Run with Docker
- `bun run docker:test` - Test with Docker

## ⚠️ Troubleshooting

### Model file not found

If you see `Model file not found`:
1. Ensure you've run `bun run install-model`
2. Check that `models/emotion-fer.onnx` exists
3. Verify the models directory is mounted correctly in Docker

### Bun version issues

Ensure Bun >= 1.3.6 is installed:
```bash
bun --version
# Should show >= 1.3.6
```

### Docker issues

If Docker conversion fails:
- Ensure Docker is running
- Check disk space (models can be large)
- Verify network connection (for downloading from Hugging Face)

## 📝 License

See [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Model: [Tanneru/Facial-Emotion-Detection-FER-RAFDB-AffectNet-BEIT-Large](https://huggingface.co/Tanneru/Facial-Emotion-Detection-FER-RAFDB-AffectNet-BEIT-Large)
- ONNX Runtime: [onnxruntime-node](https://www.npmjs.com/package/onnxruntime-node)
- Image Processing: [Sharp](https://sharp.pixelplumbing.com/)

