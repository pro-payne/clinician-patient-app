import { NextResponse } from "next/server";

type AiRequestBody = {
  prompt: string;
  conversation?: { role: "user" | "assistant"; text: string }[];
};

type AiResponse = {
  reply: string;
  meta?: { simulatedLatencyMs: number };
};

function makeMockReply(): string {
// Mock replies for demonstration purposes
  const mockResponses = [
   "The patient's heart rate is within the normal range today.",
  "Sleep duration improved compared to the previous week.",
  "Steps count shows a slight decline; consider encouraging more activity.",
  "No critical alerts in the recent health metrics.",
  "Patient reported mild fatigue; hydration and rest recommended.",
  "Your AI Assistant recommends reviewing lab results for any anomalies.",
  ];
  return mockResponses[Math.floor(Math.random() * mockResponses.length)];
  
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AiRequestBody;
    const prompt = (body?.prompt || "").trim();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    // Simulate latency: 600 - 900 ms
    const simulatedLatency = 600 + Math.floor(Math.random() * 301);
    await new Promise((res) => setTimeout(res, simulatedLatency));

    const reply = makeMockReply(prompt);

    const response: AiResponse = {
      reply,
      meta: { simulatedLatencyMs: simulatedLatency },
    };

    return NextResponse.json(response, { status: 200 });
  } catch (err) {
    console.error("AI route error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
