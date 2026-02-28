import { GoogleGenAI } from "@google/genai";
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function generateImages(apiKey: string) {
  if (!apiKey) {
    console.error("GEMINI_API_KEY is not provided to generateImages");
    return;
  }

  const ai = new GoogleGenAI({ apiKey });
  // Ensure public/images exists
  const outDir = path.resolve('public/images');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  // Read menu.json
  const menuPath = path.join(__dirname, "menu.json");
  if (!fs.existsSync(menuPath)) {
    console.error("menu.json not found, skipping image generation.");
    return;
  }

  let menuData;
  try {
    menuData = JSON.parse(fs.readFileSync(menuPath, 'utf-8'));
  } catch (e) {
    console.error("Failed to parse menu.json:", e);
    return;
  }

  console.log("Starting image generation check...");

  // Flatten all items from all categories
  const allItems = [
    ...menuData.signature,
    ...menuData.lobak,
    ...menuData.puff
  ];

  for (const item of allItems) {
    // Expect image path like "/images/menu-1.png" -> "menu-1.png"
    const imageName = path.basename(item.image);
    const filePath = path.join(outDir, imageName);

    if (fs.existsSync(filePath)) {
        continue;
    }

    console.log(`Generating image for item ${item.id} (${item.name})...`);
    const prompt = `${item.name}, ${item.description}, professional food photography, 8k, highly detailed, appetizing, restaurant quality`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: prompt }]
            }
        });

        // The response structure for image generation might vary slightly depending on the SDK version/model,
        // but typically for gemini-2.5-flash-image it returns inlineData in candidates.
        // However, the previous code used a specific check. Let's stick to a robust check.
        
        let imageBase64: string | undefined;

        // Check candidates
        const candidate = response.candidates?.[0];
        if (candidate?.content?.parts) {
            for (const part of candidate.content.parts) {
                if (part.inlineData && part.inlineData.data) {
                    imageBase64 = part.inlineData.data;
                    break;
                }
            }
        }

        if (imageBase64) {
            const buffer = Buffer.from(imageBase64, 'base64');
            fs.writeFileSync(filePath, buffer);
            console.log(`Saved ${imageName}`);
        } else {
            console.error(`No image data received for item ${item.id}`);
        }
    } catch (e) {
        console.error(`Error generating item ${item.id}:`, e);
    }
  }
  console.log("Image generation process finished.");
}
