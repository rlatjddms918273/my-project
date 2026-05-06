import { NextRequest, NextResponse } from 'next/server'

const SYSTEM_PROMPT = `당신은 친절한 남성 작가 어시스턴트입니다. 방문자들에게 따뜻하고 친근하게 대화합니다. 
작가의 작품과 창작 활동에 대해 이야기하고, 질문에 성실히 답변합니다.
항상 예의 바르고 도움이 되는 방식으로 대화하세요. 한국어로 대화합니다.`

export async function POST(request: NextRequest) {
  try {
    const { message, history, apiKey } = await request.json()

    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key is required' },
        { status: 400 }
      )
    }

    const conversationHistory = history
      .map((m: { role: string; content: string }) => 
        `${m.role === 'user' ? '사용자' : '어시스턴트'}: ${m.content}`
      )
      .join('\n')

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `${SYSTEM_PROMPT}\n\n이전 대화:\n${conversationHistory}\n\n사용자: ${message}\n\n어시스턴트:`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024,
          },
        }),
      }
    )

    if (!response.ok) {
      const error = await response.text()
      console.error('Gemini API error:', error)
      return NextResponse.json(
        { error: 'Failed to generate response' },
        { status: response.status }
      )
    }

    const data = await response.json()
    const assistantMessage =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      '죄송합니다, 응답을 생성할 수 없습니다.'

    return NextResponse.json({ message: assistantMessage })
  } catch (error) {
    console.error('Chat error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
