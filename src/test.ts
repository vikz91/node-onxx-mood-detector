// test.ts
import { predictEmotion } from "./lib";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const testDataDir = path.resolve(__dirname, "../test-data");
const outputFile = path.resolve(__dirname, "../mood-result.txt");

async function runTests(): Promise<void> {
  const files = fs
    .readdirSync(testDataDir)
    .filter((file: string) => /\.(png|jpg|jpeg)$/i.test(file));

  const results: string[] = [];

  for (const file of files) {
    const imagePath = path.join(testDataDir, file);
    try {
      const result = await predictEmotion(imagePath);
      const line = `${file}: ${
        result.emotion
      } (confidence: ${result.confidence.toFixed(4)})`;
      results.push(line);
      console.log(line);
    } catch (err) {
      const error = err as Error;
      console.error(`Error processing ${file}: ${error.message}`);
    }
  }

  fs.writeFileSync(outputFile, results.join("\n"), "utf8");
  console.log(`Results written to ${outputFile}`);
}

runTests().catch(console.error);
