'use client'

import { FiArrowRight } from 'react-icons/fi'
import { useRouter } from 'next/navigation'

interface RelatedQuestionsProps {
  answer: string
}

export default function RelatedQuestions({ answer }: RelatedQuestionsProps) {
  // Generate related questions based on the answer content
  const generateRelatedQuestions = () => {
    const questions = [
      'Can you elaborate on this?',
      'What are the key points?',
      'How does this apply in practice?',
      'Are there any limitations?',
      'What are the next steps?',
    ]

    return questions.slice(0, 3)
  }

  const relatedQuestions = generateRelatedQuestions()

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-900">Suggested questions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {relatedQuestions.map((question, index) => (
          <button
            key={index}
            className="text-left px-4 py-3 border border-gray-200 hover:border-blue-900 hover:bg-blue-50 rounded-lg transition-colors group"
          >
            <p className="text-sm text-gray-700 group-hover:text-blue-900 flex items-center gap-2">
              {question}
              <FiArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
