'use client'

import { useState } from 'react'
import { FiCopy, FiRotateCcw, FiChevronDown } from 'react-icons/fi'
import SourceReference from './SourceReference'
import RelatedQuestions from './RelatedQuestions'
import SourceModal from './SourceModal'

interface Source {
  document: string
  excerpt: string
  pageNumber?: number
}

interface ResultCardProps {
  answer: string
  sources: Source[]
  citations: string[]
  onNewSearch: () => void
}

export default function ResultCard({
  answer,
  sources,
  citations,
  onNewSearch,
}: ResultCardProps) {
  const [copied, setCopied] = useState(false)
  const [showSources, setShowSources] = useState(true)
  const [selectedSource, setSelectedSource] = useState<Source | null>(null)
  const [showSourceModal, setShowSourceModal] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(answer)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const handleSourceClick = (source: Source) => {
    setSelectedSource(source)
    setShowSourceModal(true)
  }

  // Parse citations in answer and replace with clickable elements
  const renderAnswerWithCitations = () => {
    const parts = answer.split(/(\[\d+\])/)

    return (
      <div className="text-gray-800 leading-relaxed space-y-4">
        <p>
          {parts.map((part, index) => {
            const citationMatch = part.match(/\[(\d+)\]/)
            if (citationMatch) {
              const citationNum = parseInt(citationMatch[1]) - 1
              const source = sources[citationNum]

              return (
                <button
                  key={index}
                  onClick={() => source && handleSourceClick(source)}
                  className="inline-block ml-1 px-2 py-0.5 bg-blue-100 hover:bg-blue-200 text-blue-900 rounded text-xs font-semibold transition-colors cursor-pointer"
                  title={source ? `View source: ${source.document}` : 'Citation'}
                >
                  {part}
                </button>
              )
            }
            return <span key={index}>{part}</span>
          })}
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div className="flex items-start justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Answer</h2>
          <button
            onClick={handleCopy}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Copy answer"
          >
            <FiCopy className="w-5 h-5 text-gray-600" />
            {copied && <span className="text-xs text-green-600 ml-1">Copied!</span>}
          </button>
        </div>

        <div className="mb-6">
          {renderAnswerWithCitations()}
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={onNewSearch}
            className="flex items-center gap-2 px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg transition-colors text-sm font-medium"
          >
            <FiRotateCcw className="w-4 h-4" />
            New Search
          </button>
        </div>
      </div>

      {sources.length > 0 && (
        <div className="space-y-3">
          <button
            onClick={() => setShowSources(!showSources)}
            className="flex items-center gap-2 text-gray-900 font-semibold hover:text-blue-900 transition-colors"
          >
            <FiChevronDown
              className={`w-5 h-5 transition-transform ${
                showSources ? 'rotate-180' : ''
              }`}
            />
            Sources ({sources.length})
          </button>

          {showSources && (
            <div className="space-y-3">
              {sources.map((source, index) => (
                <SourceReference
                  key={index}
                  source={source}
                  citationNumber={index + 1}
                  onClick={() => handleSourceClick(source)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <RelatedQuestions answer={answer} />

      {showSourceModal && selectedSource && (
        <SourceModal
          source={selectedSource}
          onClose={() => setShowSourceModal(false)}
        />
      )}
    </div>
  )
}
