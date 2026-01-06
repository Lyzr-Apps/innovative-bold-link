'use client'

import { FiSettings } from 'react-icons/fi'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-900 to-blue-800 border-b border-blue-700 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md">
            <span className="font-bold text-blue-900 text-lg">K</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Knowledge Search</h1>
            <p className="text-xs text-blue-100">AI-powered document assistant</p>
          </div>
        </div>

        <button
          className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
          aria-label="Settings"
          title="Settings"
        >
          <FiSettings className="w-6 h-6 text-white" />
        </button>
      </div>
    </header>
  )
}
