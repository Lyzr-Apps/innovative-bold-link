'use client'

import { FiTrash2, FiChevronRight } from 'react-icons/fi'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

interface ConversationHistoryProps {
  messages: Message[]
  onSelectMessage: (message: Message) => void
  onClearHistory: () => void
}

export default function ConversationHistory({
  messages,
  onSelectMessage,
  onClearHistory,
}: ConversationHistoryProps) {
  const userMessages = messages.filter((m) => m.role === 'user')

  if (userMessages.length === 0) {
    return (
      <div className="text-center py-6 text-gray-500">
        <p className="text-sm">No conversation history yet</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900 text-sm">Recent Questions</h3>
        <button
          onClick={onClearHistory}
          className="p-1 hover:bg-gray-100 rounded transition-colors"
          title="Clear history"
        >
          <FiTrash2 className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      <div className="space-y-2">
        {userMessages.map((message) => (
          <button
            key={message.id}
            onClick={() => onSelectMessage(message)}
            className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors group"
          >
            <p className="text-sm text-gray-700 line-clamp-2 group-hover:text-gray-900">
              {message.content}
            </p>
            <FiChevronRight className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity float-right mt-1" />
          </button>
        ))}
      </div>
    </div>
  )
}
