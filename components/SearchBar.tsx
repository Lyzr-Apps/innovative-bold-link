'use client'

import { useState, useEffect } from 'react'
import { FiSearch, FiMic, FiMenu } from 'react-icons/fi'

interface SearchBarProps {
  onSearch: (query: string) => void
  isLoading: boolean
  onToggleSidebar: () => void
}

export default function SearchBar({
  onSearch,
  isLoading,
  onToggleSidebar,
}: SearchBarProps) {
  const [query, setQuery] = useState('')
  const inputRef = useState<HTMLInputElement | null>(null)[1]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim() && !isLoading) {
      onSearch(query)
      setQuery('')
    }
  }

  useEffect(() => {
    const input = document.querySelector('input[placeholder*="Ask"]') as HTMLInputElement
    if (input) {
      input.focus()
    }
  }, [])

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex gap-2 items-center">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
          aria-label="Toggle sidebar"
        >
          <FiMenu className="w-5 h-5 text-gray-600" />
        </button>

        <div className="flex-1 relative flex items-center bg-white border border-gray-300 rounded-lg shadow-sm hover:border-gray-400 focus-within:border-blue-900 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
          <FiSearch className="w-5 h-5 text-gray-400 ml-3 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask anything about your documents..."
            className="flex-1 px-4 py-3 bg-transparent border-none outline-none text-gray-900 placeholder-gray-500"
            disabled={isLoading}
            autoFocus
          />
          <button
            type="button"
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors mr-1"
            aria-label="Voice input"
            title="Voice input (optional)"
          >
            <FiMic className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="px-6 py-3 bg-blue-900 hover:bg-blue-800 disabled:bg-gray-300 text-white rounded-lg font-medium transition-colors flex items-center gap-2 whitespace-nowrap"
        >
          {isLoading ? (
            <>
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Searching
            </>
          ) : (
            <>
              <FiSearch className="w-5 h-5" />
              Search
            </>
          )}
        </button>
      </div>
    </form>
  )
}
