import type { Metadata, Viewport } from 'next'
import './globals.css'
import { AgentInterceptorProvider } from '@/components/AgentInterceptorProvider'
import Header from '@/components/Header'

export const metadata: Metadata = {
  title: 'Knowledge Search Assistant',
  description: 'Search your knowledge base with AI-powered responses and citations',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-white antialiased" suppressHydrationWarning>
        <AgentInterceptorProvider>
          <Header />
          {children}
        </AgentInterceptorProvider>
      </body>
    </html>
  )
}
