import { NextRequest, NextResponse } from 'next/server'

const AGENT_ID = '695ce996a45696ac999e3deb'
const AGENT_API_BASE = process.env.NEXT_PUBLIC_AGENT_API_BASE || 'https://api.studio.lyzr.ai'

interface ConversationMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  citations?: string[]
  sources?: Array<{
    document: string
    excerpt: string
    pageNumber?: number
  }>
}

interface RequestBody {
  message: string
  conversationHistory: ConversationMessage[]
}

interface AgentResponse {
  response?: string
  message?: string
  data?: {
    response?: string
    message?: string
  }
  citations?: string[]
  sources?: Array<{
    document: string
    excerpt: string
    pageNumber?: number
  }>
}

export async function POST(request: NextRequest) {
  try {
    const body: RequestBody = await request.json()
    const { message, conversationHistory } = body

    if (!message || message.trim() === '') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Format conversation history for the agent
    const formattedHistory = conversationHistory
      .map((msg) => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
      .join('\n\n')

    const agentPrompt = formattedHistory
      ? `Previous conversation:\n${formattedHistory}\n\nUser: ${message}`
      : message

    // Call the agent API
    const agentResponse = await fetch(
      `${AGENT_API_BASE}/v1/agents/${AGENT_ID}/chat`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.LYZR_API_KEY || ''}`,
        },
        body: JSON.stringify({
          message: agentPrompt,
          include_trace: true,
        }),
      }
    )

    if (!agentResponse.ok) {
      const errorText = await agentResponse.text()
      console.error('Agent API error:', agentResponse.status, errorText)

      // Fallback response
      return NextResponse.json({
        answer: 'I could not search the knowledge base at this time. Please try again.',
        citations: [],
        sources: [],
      })
    }

    const agentData: AgentResponse = await agentResponse.json()

    // Extract the response text
    let responseText = ''
    if (agentData.response) {
      responseText = agentData.response
    } else if (agentData.message) {
      responseText = agentData.message
    } else if (agentData.data?.response) {
      responseText = agentData.data.response
    } else if (agentData.data?.message) {
      responseText = agentData.data.message
    }

    // Extract citations from response (format: [1], [2], etc.)
    const citationMatches = responseText.match(/\[\d+\]/g) || []
    const citations = [...new Set(citationMatches)].sort((a, b) => {
      const numA = parseInt(a.match(/\d+/)?.[0] || '0')
      const numB = parseInt(b.match(/\d+/)?.[0] || '0')
      return numA - numB
    })

    // Parse sources from agent response if available
    const sources = agentData.sources || []

    // If no citations found in response, try to extract from sources
    let enhancedResponse = responseText
    if (sources.length > 0 && !citationMatches.length) {
      // Add citations to the response based on sources
      const sourceCitations = sources
        .map((_, index) => `[${index + 1}]`)
        .slice(0, 3)
      enhancedResponse = responseText + ' ' + sourceCitations.join(' ')
    }

    return NextResponse.json({
      answer: enhancedResponse,
      citations: citations.length > 0 ? citations : sources.map((_, i) => `[${i + 1}]`),
      sources: sources.map((source, index) => ({
        document: source.document || `Source ${index + 1}`,
        excerpt: source.excerpt || '',
        pageNumber: source.pageNumber,
      })),
    })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      {
        error: 'Internal server error',
        answer: 'An error occurred while processing your request.',
      },
      { status: 500 }
    )
  }
}
