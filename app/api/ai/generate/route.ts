import Groq from "groq-sdk";
import { auth } from "@clerk/nextjs/server";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const { clientName, projectType, budget, scope } = await req.json();

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: `You are a professional proposal writer. Generate a compelling business proposal in JSON format only. No markdown, no extra text, just valid JSON.`,
      },
      {
        role: "user",
        content: `Generate a professional proposal with these details:
Client Name: ${clientName}
Project Type: ${projectType}
Budget: $${budget}
Project Scope: ${scope}

Return ONLY this JSON structure:
{
  "title": "proposal title",
  "summary": "2-3 sentence executive summary",
  "sections": [
    { "heading": "About Us", "content": "..." },
    { "heading": "Project Understanding", "content": "..." },
    { "heading": "Our Approach", "content": "..." },
    { "heading": "Deliverables", "content": "..." },
    { "heading": "Timeline", "content": "..." },
    { "heading": "Investment", "content": "..." },
    { "heading": "Why Choose Us", "content": "..." }
  ],
  "totalAmount": ${budget},
  "validDays": 30
}`,
      },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  const text = completion.choices[0].message.content ?? "";

  try {
    const clean = text.replace(/```json|```/g, "").trim();
    const proposal = JSON.parse(clean);
    return Response.json({ proposal });
  } catch {
    return new Response("Failed to parse AI response", { status: 500 });
  }
}
