'use client'

import { FiFileText } from 'react-icons/fi'

interface Source {
  document: string
  excerpt: string
  pageNumber?: number
}

interface SourceReferenceProps {
  source: Source
  citationNumber: number
  onClick: () => void
}

export default function SourceReference({
  source,
  citationNumber,
  onClick,
}: SourceReferenceProps) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-gray-50 hover:bg-gray-100 border border-gray-200 hover:border-gray-300 rounded-lg p-4 transition-colors"
    >
      <div className="flex gap-3">
        <div className="flex-shrink-0">
          <FiFileText className="w-5 h-5 text-blue-900 mt-0.5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-block px-2 py-0.5 bg-blue-100 text-blue-900 rounded text-xs font-semibold">
              [{citationNumber}]
            </span>
            <h3 className="text-sm font-semibold text-gray-900 truncate">
              {source.document}
            </h3>
            {source.pageNumber && (
              <span className="text-xs text-gray-500">p. {source.pageNumber}</span>
            )}
          </div>
          <p className="text-sm text-gray-600 line-clamp-2">
            {source.excerpt}
          </p>
        </div>
      </div>
    </button>
  )
}
