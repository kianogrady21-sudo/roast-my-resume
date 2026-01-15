import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

export async function POST(request: NextRequest) {
  try {
    const { resume } = await request.json()
    if (!resume || resume.length < 100) return NextResponse.json({ error: 'Resume too short (min 100 chars)' }, { status: 400 })

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: 'You are a brutally honest resume critic and hiring manager. Respond only with valid JSON.' },
        { role: 'user', content: `Roast this resume while providing useful feedback.

RESUME:
${resume.slice(0, 3000)}

Respond with ONLY valid JSON:
{
  "overallScore": <0-100>,
  "verdict": "<Short verdict like 'Hire Immediately' or 'Needs Major Work' or 'Straight to Trash'>",
  "roast": "<2-3 sentences of savage but constructive roasting>",
  "categories": [
    { "name": "First Impression", "score": <0-100>, "feedback": "<1-2 sentences>" },
    { "name": "Experience", "score": <0-100>, "feedback": "<1-2 sentences>" },
    { "name": "Skills Section", "score": <0-100>, "feedback": "<1-2 sentences>" },
    { "name": "Formatting", "score": <0-100>, "feedback": "<1-2 sentences>" },
    { "name": "Impact & Results", "score": <0-100>, "feedback": "<1-2 sentences>" },
    { "name": "ATS Friendliness", "score": <0-100>, "feedback": "<1-2 sentences>" }
  ]
}

Common resume sins: buzzwords, no metrics, walls of text, typos, generic objectives, irrelevant skills.` }
      ],
      temperature: 0.8,
      max_tokens: 1500,
    })

    const text = completion.choices[0]?.message?.content || ''
    const cleaned = text.replace(/```json\n?|\n?```/g, '').trim()
    return NextResponse.json(JSON.parse(cleaned))
  } catch (error: any) {
    console.error('Resume roast error:', error)
    return NextResponse.json({ error: error.message || 'Failed to roast resume' }, { status: 500 })
  }
}
