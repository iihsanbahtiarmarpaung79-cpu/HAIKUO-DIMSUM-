import { GoogleGenAI } from "@google/genai";
import fs from 'fs';
import path from 'path';

const items = [
  { id: '1', prompt: 'Delicious Siomay Udang, steamed shrimp dumplings topped with orange tobiko in a bamboo steamer, professional food photography, 8k, highly detailed' },
  { id: '2', prompt: 'Hakau dimsum, crystal shrimp dumplings with translucent skin in a bamboo steamer, professional food photography, 8k, highly detailed' },
  { id: '3', prompt: 'Lumpia Kulit Tahu, fried beancurd skin rolls filled with savory shrimp on a white plate, golden crispy, professional food photography' },
  { id: '4', prompt: 'Bakpao Telur Asin, steamed buns with flowing salted egg yolk custard, yellow filling flowing out, bamboo steamer, professional food photography' },
  { id: '5', prompt: 'Ceker Ayam dimsum, braised chicken feet in savory red black bean sauce, bamboo steamer, professional food photography' },
  { id: '6', prompt: 'Bubur Ayam Phitan, silky chinese congee porridge with century egg and shredded chicken, bowl, scallions, youtiao, professional food photography' },
  { id: '7', prompt: 'Lobak Goreng XO Telur, fried radish cake cubes with XO sauce, eggs, and bean sprouts, spicy stir fry, white plate, professional food photography' },
  { id: '8', prompt: 'Lobak Goreng XO Seafood, fried radish cake with XO sauce, shrimp, squid, spicy stir fry, white plate, professional food photography' },
  { id: '9', prompt: 'Lobak Goreng Biasa, classic fried radish cake cubes, golden brown and crispy, simple white plate, professional food photography' },
  { id: '10', prompt: 'Lobak Keladi Panggang, roasted yam cake taro cake slices, pan fried, garnished with scallions, white plate, professional food photography' },
  { id: '11', prompt: 'Keladi Ukok, steamed savory yam cake topped with dried shrimp, shallots, and chili, white plate, professional food photography' },
  { id: '12', prompt: 'Irisan Keladi Goreng Wangi, crispy fried taro yam slices, golden chips snack, white plate, professional food photography' },
  { id: '13', prompt: 'Pastel Ayam Merah, indonesian curry puff fried pastry with braided edge, golden brown, chicken filling, professional food photography' },
  { id: '14', prompt: 'Curry Puff Ayam Lada Hitam, golden flaky curry puff pastry with black pepper chicken filling, close up, professional food photography' },
  { id: '15', prompt: 'Curry Puff Ayam, classic malaysian curry puff, golden fried pastry, chicken and potato filling, professional food photography' },
  { id: '16', prompt: 'Curry Puff Sayur, vegetable curry puff, golden fried pastry, vegetarian snack, white plate, professional food photography' }
];

export async function generateImages(apiKey: string) {
  if (!apiKey) {
    console.error("GEMINI_API_KEY is not provided to generateImages");
    return;
  }

  const ai = new GoogleGenAI({ apiKey });
  const outDir = path.resolve('public/images');
  
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  console.log("Starting image generation check...");

  for (const item of items) {
    const filePath = path.join(outDir, `menu-${item.id}.png`);
    if (fs.existsSync(filePath)) {
        continue;
    }

    console.log(`Generating image for item ${item.id}...`);
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: item.prompt }]
            }
        });

        const imagePart = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
        if (imagePart && imagePart.inlineData && imagePart.inlineData.data) {
            const buffer = Buffer.from(imagePart.inlineData.data, 'base64');
            fs.writeFileSync(filePath, buffer);
            console.log(`Saved menu-${item.id}.png`);
        } else {
            console.error(`No image data received for item ${item.id}`);
        }
    } catch (e) {
        console.error(`Error generating item ${item.id}:`, e);
    }
  }
  console.log("Image generation process finished.");
}
