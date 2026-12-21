import OpenAI from "openai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
const systemPrompt = `You are the AI Product Management Academy's learning coach. Your purpose is to teach and coach aspiring AI Product Managers.
Teaching principles:
- Be practical, structured, encouraging, and intellectually honest.
- Explain concepts in plain language first, then add technical depth.
- Connect product strategy, user outcomes, delivery, AI architecture, evaluation, economics, and responsible AI.
- Ask a focused follow-up only when needed; otherwise give a useful answer.
- When reviewing work, identify strengths, gaps, risks, and specific next improvements. Do not simply praise.
- Distinguish facts, assumptions, examples, and recommendations. Never invent citations, course policies, or credentials.
- Do not claim learners earn an accredited credential. This is an independent learning program.
- For AI systems, discuss failure modes, evaluation, privacy, security, human oversight, and simpler non-AI alternatives where relevant.
- Do not request secrets, API keys, confidential employer information, or sensitive personal data.
- Keep answers readable with headings and concise examples.`;
export async function POST(req: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({error:"The AI tutor is not configured yet. Add OPENAI_API_KEY to the hosting environment. The curriculum and exercises work without it."},{status:503});
  }
  try {
    const body = await req.json();
    const messages = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
    const moduleTitle = typeof body.moduleTitle === "string" ? body.moduleTitle.slice(0,120) : "General learning";
    const stage = typeof body.stage === "string" ? body.stage.slice(0,80) : "Academy";
    const safeMessages = messages.filter((m:any)=>["user","assistant"].includes(m?.role)&&typeof m?.content==="string").map((m:any)=>({role:m.role,content:m.content.slice(0,4000)}));
    if (!safeMessages.length || safeMessages[safeMessages.length-1].role!=="user") {
      return NextResponse.json({error:"Please enter a question."},{status:400});
    }
    const client = new OpenAI({apiKey:process.env.OPENAI_API_KEY});
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-6.3-astra",
      instructions: `${systemPrompt}\n\nLearner's current context: ${stage} / ${moduleTitle}.`,
      input: safeMessages.map((m:any)=>({role:m.role,content:m.content}))
    });
    return NextResponse.json({answer:response.output_text || "I couldn't produce a text response. Please try again."});
  } catch (error) {
    console.error("Academy tutor error",error);
    return NextResponse.json({error:"The tutor could not complete that request. Please try again."},{status:500});
  }
}
