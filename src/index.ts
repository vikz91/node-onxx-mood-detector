#!/usr/bin/env bun
import { predictEmotion } from "./lib";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import fs from "fs";

const argv = await yargs(hideBin(process.argv))
  .usage("Usage: $0 [image] (reads from stdin if no image provided)")
  .help()
  .parseAsync();

async function readStdin(): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    process.stdin.on("data", (chunk: Buffer) => chunks.push(chunk));
    process.stdin.on("end", () => resolve(Buffer.concat(chunks)));
    process.stdin.on("error", reject);
  });
}

let imageInput: string | Buffer;
if (argv._[0]) {
  const imagePath = argv._[0] as string;
  if (!fs.existsSync(imagePath)) {
    console.error("❌ Image file not found");
    process.exit(1);
  }
  imageInput = imagePath;
} else {
  // Read from stdin
  imageInput = await readStdin();
}

try {
  const result = await predictEmotion(imageInput);
  console.log("🧠 Emotion Detected:");
  console.log(`   → ${result.emotion}`);
} catch (err) {
  const error = err as Error;
  console.error("❌ Inference failed:", error.message);
}
