import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { dishList, allergies, severityLevels, crossContaminationTolerance, diningContext, ingredientBrands } = await req.json();

    const response = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are an expert food safety specialist and allergen analyst. Generate a comprehensive allergen risk report including: allergen risk report per dish with severity rating (Low/Medium/High/Critical), safe alternatives per allergen, cross-contamination precautions, substitutions for high-risk ingredients, emergency protocol notes, and kid-friendly/elderly safety flags. Format with markdown headers, color-coded severity indicators, and clear warnings.`,
        },
        {
          role: "user",
          content: `Analyze recipes/dishes for allergen safety:
- Recipe or Dish List: ${dishList}
- Known Allergies and Severity Levels: ${allergies}
- Cross-Contamination Tolerance: ${crossContaminationTolerance}
- Dining Context: ${diningContext}
- Ingredient Brands Available: ${ingredientBrands}

Please provide: per-dish allergen risk report with severity ratings, safe alternatives, cross-contamination precautions, substitutions, emergency protocols, and safety flags for vulnerable groups.`,
        },
      ],
      temperature: 0.5,
      max_tokens: 3000,
    });

    return NextResponse.json({ result: response.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
