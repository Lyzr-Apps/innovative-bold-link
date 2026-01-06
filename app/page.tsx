'use client'

import { useState, useRef, useEffect } from 'react'
import SearchBar from '@/components/SearchBar'
import ResultCard from '@/components/ResultCard'
import ConversationHistory from '@/components/ConversationHistory'
import LoadingState from '@/components/LoadingState'
import Sidebar from '@/components/Sidebar'

interface Message {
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

export default function HomePage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSearch = async (query: string) => {
    if (!query.trim()) return

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: query,
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: query,
          conversationHistory: messages,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()

      const assistantMessage: Message = {
        id: `msg-${Date.now()}-assistant`,
        role: 'assistant',
        content: data.answer || data.message,
        citations: data.citations,
        sources: data.sources,
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      const errorMessage: Message = {
        id: `msg-${Date.now()}-error`,
        role: 'assistant',
        content: 'I encountered an error while searching the knowledge base. Please try again.',
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleNewSearch = () => {
    setMessages([])
    setSidebarOpen(false)
  }

  const lastAssistantMessage = messages.filter((m) => m.role === 'assistant').pop()

  return (
    <div className="min-h-screen bg-white flex">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        messages={messages}
        onSelectMessage={(message) => {
          const messageIndex = messages.indexOf(message)
          if (messageIndex !== -1) {
            setMessages(messages.slice(0, messageIndex + 1))
          }
        }}
      />

      <main className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center py-20">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  What would you like to know?
                </h1>
                <p className="text-lg text-gray-600 text-center max-w-md">
                  Ask questions about your documents and get instant, cited answers.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((message) => (
                  <div key={message.id}>
                    {message.role === 'user' ? (
                      <div className="flex justify-end mb-4">
                        <div className="bg-blue-50 text-blue-900 rounded-lg px-4 py-3 max-w-xl break-words">
                          {message.content}
                        </div>
                      </div>
                    ) : (
                      <ResultCard
                        answer={message.content}
                        sources={message.sources || []}
                        citations={message.citations || []}
                        onNewSearch={handleNewSearch}
                      />
                    )}
                  </div>
                ))}
                {isLoading && <LoadingState />}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 py-6 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <SearchBar
              onSearch={handleSearch}
              isLoading={isLoading}
              onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
