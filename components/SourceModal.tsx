'use client'

import { FiX } from 'react-icons/fi'

interface Source {
  document: string
  excerpt: string
  pageNumber?: number
}

interface SourceModalProps {
  source: Source
  onClose: () => void
}

export default function SourceModal({ source, onClose }: SourceModalProps) {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{source.document}</h2>
            {source.pageNumber && (
              <p className="text-sm text-gray-600">Page {source.pageNumber}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <FiX className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="p-6">
          <div className="prose prose-sm max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {source.excerpt}
            </p>
          </div>
        </div>

        <div className="bg-gray-50 border-t border-gray-200 p-6">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
