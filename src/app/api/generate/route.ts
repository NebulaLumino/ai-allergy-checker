import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { ingredients, allergies } = body;

    if (!ingredients) {
      return NextResponse.json({ error: "Ingredients list is required" }, { status: 400 });
    }

    const { OpenAI } = await import("openai");
    const client = new OpenAI({
      baseURL: "https://api.deepseek.com/v1",
      apiKey: process.env.OPENAI_API_KEY,
    });

    const prompt = `You are an expert allergen safety specialist and food scientist. Analyze the following recipe/ingredients for allergens:

**Recipe / Ingredients:** ${ingredients}
**Known Allergies / Sensitivities:** ${allergies || "Specify allergens of concern"}

Please provide a comprehensive allergy safety report including:
1. CLEAR verdict: SAFE / CAUTION / UNSAFE for the specified allergens
2. Identified allergen risks (which ingredients contain or may contain the allergens)
3. Cross-contamination warnings (facility warnings, "may contain" risks)
4. Hidden allergen sources (e.g., soy in Worcestershire, milk in some bread coatings, etc.)
5. Severity assessment (mild reaction possible / anaphylaxis risk)
6. Safe ingredient swaps if allergens are found
7. Recommended next steps before cooking

Be thorough, clear, and err on the side of caution. Safety first.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert allergen safety specialist and food scientist with deep knowledge of hidden allergens, cross-contamination risks, and food labeling regulations." },
        { role: "user", content: prompt },
      ],
      temperature: 0.3,
      max_tokens: 2000,
    });

    const result = completion.choices[0]?.message?.content || "No analysis generated.";

    return NextResponse.json({ result });
  } catch (error: unknown) {
    console.error("Generate error:", error);
    const message = error instanceof Error ? error.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
