// lib.ts
import ort from "onnxruntime-node";
import sharp from "sharp";
import fs from "fs";
import labels from "./labels.json" with { type: "json" };

const MODEL_PATH = "./models/emotion-fer.onnx";

let session: ort.InferenceSession | null = null;

export async function loadModel(): Promise<ort.InferenceSession> {
  if (!session) {
    session = await ort.InferenceSession.create(MODEL_PATH, {
      executionProviders: ["cpu"],
    });
  }
  return session;
}

export interface EmotionResult {
  emotion: string;
  confidence: number;
}

export async function predictEmotion(
  imageInput: string | Buffer
): Promise<EmotionResult> {
  let imageBuffer: Buffer;
  if (typeof imageInput === "string") {
    imageBuffer = fs.readFileSync(imageInput);
  } else {
    imageBuffer = imageInput;
  }

  // Model expects 224x224 RGB
  const image = await sharp(imageBuffer)
    .resize(224, 224)
    .removeAlpha()
    .raw()
    .toBuffer();

  // Convert to Float32 and normalize
  const floatData = new Float32Array(3 * 224 * 224);
  const mean: readonly number[] = [0.5, 0.5, 0.5];
  const std: readonly number[] = [0.5, 0.5, 0.5];

  if (image.length < 224 * 224 * 3) {
    throw new Error("Invalid image buffer size");
  }

  for (let i = 0; i < 224 * 224; i++) {
    for (let c = 0; c < 3; c++) {
      const pixelIndex = i * 3 + c;
      const pixel = (image[pixelIndex] ?? 0) / 255;
      const meanVal = mean[c] ?? 0.5;
      const stdVal = std[c] ?? 0.5;
      floatData[c * 224 * 224 + i] = (pixel - meanVal) / stdVal;
    }
  }

  const tensor = new ort.Tensor("float32", floatData, [1, 3, 224, 224]);

  const sess = await loadModel();
  const results = await sess.run({ pixel_values: tensor });

  const outputKeys = Object.keys(results);
  if (outputKeys.length === 0) {
    throw new Error("Model returned no output");
  }

  const outputKey = outputKeys[0];
  if (!outputKey) {
    throw new Error("Model output key is undefined");
  }

  const outputTensor = results[outputKey];
  if (!outputTensor) {
    throw new Error("Model output tensor is undefined");
  }

  const logits = outputTensor.data as Float32Array;
  if (logits.length === 0) {
    throw new Error("Model output is empty");
  }

  const logitsArray = Array.from(logits);
  const maxValue = Math.max(...logitsArray);
  const maxIdx = logitsArray.indexOf(maxValue);

  if (maxIdx < 0 || maxIdx >= labels.length) {
    throw new Error(`Invalid emotion index: ${maxIdx}`);
  }

  const confidence = logits[maxIdx];
  if (confidence === undefined) {
    throw new Error("Confidence value is undefined");
  }

  return {
    emotion: labels[maxIdx] as string,
    confidence,
  };
}

