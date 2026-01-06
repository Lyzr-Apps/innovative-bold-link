'use client'

import { FiX } from 'react-icons/fi'
import ConversationHistory from './ConversationHistory'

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

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  messages: Message[]
  onSelectMessage: (message: Message) => void
}

export default function Sidebar({
  isOpen,
  onClose,
  messages,
  onSelectMessage,
}: SidebarProps) {
  const handleSelectMessage = (message: Message) => {
    onSelectMessage(message)
    onClose()
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 shadow-lg transform transition-transform z-50 lg:static lg:transform-none lg:border-r lg:border-gray-200 lg:shadow-none pt-20 lg:pt-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="h-full overflow-y-auto p-4 lg:p-6 flex flex-col">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg lg:hidden"
            aria-label="Close sidebar"
          >
            <FiX className="w-6 h-6 text-gray-600" />
          </button>

          <ConversationHistory
            messages={messages}
            onSelectMessage={handleSelectMessage}
            onClearHistory={() => {
              // Conversation history will be cleared by parent component
            }}
          />

          <div className="mt-8 pt-8 border-t border-gray-200 space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 text-sm mb-3">
                Saved Queries
              </h3>
              <p className="text-xs text-gray-500">
                No saved queries yet. Ask a question to get started.
              </p>
            </div>
          </div>

          <div className="mt-auto pt-8 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Knowledge Search Assistant
            </p>
            <p className="text-xs text-gray-400 text-center mt-1">
              v1.0
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}
