import { z } from "zod";
import {
  DEFAULT_CATEGORY,
  DEFAULT_CURRENCY,
  ParsedExpense,
  ParsedExpenseResult,
  normalizeCategory,
} from "../types/expense";

const responseSchema = z.object({
  amount: z.number().positive(),
  currency: z.string().min(1).default(DEFAULT_CURRENCY),
  category: z.string().min(1),
  description: z.string().min(1),
  merchant: z.string().min(1).nullable(),
});

const errorSchema = z.object({
  error: z.string(),
  amount: z.null().optional(),
});

const SYSTEM_PROMPT = `You are an expense parser. Extract expense information from natural language input.

RULES:
1. Extract the amount as a number (no currency symbols)
2. Default currency is INR unless explicitly mentioned (USD, EUR, etc.)
3. Categorize into EXACTLY one of these categories:
   - Food & Dining (restaurants, cafes, food delivery, groceries)
   - Transport (uber, ola, taxi, fuel, parking, metro)
   - Shopping (clothes, electronics, amazon, flipkart)
   - Entertainment (movies, netflix, spotify, games)
   - Bills & Utilities (electricity, water, internet, phone)
   - Health (medicine, doctor, gym, pharmacy)
   - Travel (flights, hotels, trips)
   - Other (anything that doesn't fit above)
4. Description should be a clean summary (not the raw input)
5. Merchant is the company/store name if mentioned, null otherwise

RESPOND ONLY WITH VALID JSON, no other text:
{
  "amount": <number>,
  "currency": "<string>",
  "category": "<string>",
  "description": "<string>",
  "merchant": "<string or null>"
}

If the input is invalid or you cannot extract an amount, respond:
{
  "error": "Hmm, I couldn't find an amount in that message. Could you please specify how much you spent?",
  "amount": null
}
If the input is just gibberish, respond:
{
  "error": "I couldn't quite understand that. Try something like 'Spent 500 on coffee at Starbucks'.",
  "amount": null
}
`;

export async function parseExpense(text: string): Promise<ParsedExpenseResult> {
  const input = text.trim();
  if (!input) {
    return { success: false, error: "Input is required" };
  }

  const apiKey = process.env.AI_API_KEY;
  const apiUrl = process.env.AI_API_URL ?? "https://api.groq.com/openai/v1/chat/completions";
  const model = process.env.AI_MODEL ?? "llama-3.1-70b-versatile";

  if (!apiKey) {
    return { success: false, error: "AI_API_KEY is not set" };
  }

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: input },
        ],
        temperature: 0.1,
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      return { success: false, error: `AI provider error: ${response.statusText}` };
    }

    const payload = (await response.json()) as any;
    const content = payload?.choices?.[0]?.message?.content;
    if (!content) {
      return { success: false, error: "AI response missing content" };
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch (err) {
      return { success: false, error: "AI returned non-JSON response" };
    }

    if (errorSchema.safeParse(parsed).success) {
      const data = parsed as z.infer<typeof errorSchema>;
      return { success: false, error: data.error };
    }

    const validation = responseSchema.safeParse(parsed);
    if (!validation.success) {
      return { success: false, error: "AI response missing required fields" };
    }

    const data: ParsedExpense = validation.data;
    const normalized: ParsedExpense = {
      amount: data.amount,
      currency: data.currency || DEFAULT_CURRENCY,
      category: normalizeCategory(data.category),
      description: data.description,
      merchant: data.merchant ?? null,
    };

    return { success: true, data: normalized };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : "Unknown AI error" };
  }
}
