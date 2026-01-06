# Knowledge Search Assistant - Complete Application

A production-ready Next.js application for searching a knowledge base using AI-powered responses with citations and source references.

## Features

- **AI-Powered Search**: Ask natural language questions about your documents
- **Citation System**: Responses include inline citations [1], [2], etc. linking to sources
- **Source References**: View document excerpts and metadata
- **Source Preview Modal**: Click citations to see full source context
- **Conversation History**: Track previous questions and restore context
- **Related Questions**: Suggested follow-up questions based on current answer
- **Copy Answer**: Copy response text with one click
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Professional UI**: Deep blue (#1a365d) color scheme with clean, modern design
- **Loading States**: Skeleton loaders with pulsing animations
- **Error Handling**: User-friendly error messages

## Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **UI**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: react-icons
- **State Management**: React Hooks
- **API**: Server-side integration with Lyzr Agent API

## Project Structure

```
/app/project/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Agent API endpoint
│   ├── layout.tsx                # Root layout with header
│   ├── page.tsx                  # Main search interface
│   └── globals.css               # Global styles
├── components/
│   ├── Header.tsx                # App header with branding
│   ├── SearchBar.tsx             # Search input & submit
│   ├── ResultCard.tsx            # Answer display with citations
│   ├── SourceReference.tsx       # Source reference cards
│   ├── SourceModal.tsx           # Source preview modal
│   ├── LoadingState.tsx          # Skeleton loading state
│   ├── RelatedQuestions.tsx      # Suggested follow-up questions
│   ├── ConversationHistory.tsx   # Message history component
│   └── Sidebar.tsx               # Collapsible sidebar
├── .env.example                  # Environment variable template
└── KNOWLEDGE_SEARCH_README.md    # This file
```

## Setup Instructions

### 1. Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Lyzr Agent API key (from Lyzr Studio)

### 2. Environment Configuration

Copy the environment template and add your API key:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
LYZR_API_KEY=your_actual_api_key_here
NEXT_PUBLIC_AGENT_API_BASE=https://api.studio.lyzr.ai
```

**Important**: The `LYZR_API_KEY` is only used server-side in `/app/api/chat/route.ts` for security.

### 3. Install Dependencies

```bash
npm install
# or
yarn install
```

### 4. Run Development Server

```bash
npm run dev
# or
yarn dev
```

The application will be available at:
- **Local**: http://localhost:3333
- **Network**: http://0.0.0.0:3333 (accessible from other machines)

### 5. Build for Production

```bash
npm run build
npm start
```

## Component Overview

### Header.tsx
- Application branding with "K" logo
- Title: "Knowledge Search"
- Settings icon placeholder
- Deep blue background with gradient

### SearchBar.tsx
- Text input field with placeholder
- Search icon and submit button
- Voice input icon (decorative)
- Sidebar toggle for mobile
- Loading state with spinner
- Auto-focus behavior

### ResultCard.tsx
- Displays AI response with inline citations
- Copy answer button with feedback
- Sources section (collapsible)
- Related questions suggestions
- New Search button to clear conversation
- Handles citation click to open source preview

### SourceReference.tsx
- Document icon
- Source document name
- Relevant excerpt preview (2-line clamp)
- Citation number badge
- Page number (if available)
- Clickable to open source modal

### SourceModal.tsx
- Full source document display
- Document title and page number
- Complete excerpt with preserved formatting
- Close button
- Backdrop click to dismiss

### LoadingState.tsx
- Skeleton layout matching ResultCard
- Pulsing animation on skeleton elements
- "Searching knowledge base..." message
- Multiple skeleton source cards

### RelatedQuestions.tsx
- Auto-generated follow-up suggestions
- Clickable question buttons
- Hover animation with arrow icon
- Grid layout (1-2 columns responsive)

### ConversationHistory.tsx
- List of previous user questions
- Click to restore message context
- Clear history button
- Empty state message
- Scrollable list

### Sidebar.tsx
- Collapsible on mobile (toggle with menu button)
- Always visible on desktop (lg: breakpoint)
- Conversation history section
- Saved queries placeholder
- Footer with app version
- Smooth open/close animation
- Click backdrop to close on mobile

### API Route: /api/chat
- POST endpoint for search queries
- Accepts message and conversation history
- Calls Lyzr Agent API with agent_id: 695ce996a45696ac999e3deb
- Extracts citations from response
- Parses source references
- Returns formatted JSON response
- Error handling with fallback message

## Usage

### Basic Search Flow

1. **Initial View**: User sees welcome message with search bar
2. **Enter Query**: Type question in search bar and press Enter or click Search
3. **Loading**: Skeleton loaders display while agent processes query
4. **Results**: Response appears with inline citations [1], [2], etc.
5. **Sources**: Document references listed below response
6. **Interaction**:
   - Click citation to preview source
   - Click source reference for more context
   - Click related question to search
   - Click "Copy Answer" to copy response
   - Click "New Search" to clear and start over

### Conversation Context

The application maintains full conversation history:
- Each user message is stored with unique ID
- Conversation history is passed to the agent for context
- Click previous question in sidebar to restore that point in conversation
- New questions automatically include previous context

## Styling & Customization

### Color Scheme
- **Primary Blue**: #1a365d (deep blue)
- **Background**: #ffffff (white)
- **Text**: #111827 (dark gray)
- **Borders**: #e5e7eb (light gray)
- **Accents**: #dbeafe (light blue for highlights)

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Responsive Behavior
- **Mobile**: Sidebar hidden, toggle with menu button
- **Tablet**: Sidebar collapsible
- **Desktop**: Sidebar always visible

## API Integration Details

### Chat Endpoint

**Request** (POST `/api/chat`):
```json
{
  "message": "What is the main topic?",
  "conversationHistory": [
    {
      "id": "msg-123",
      "role": "user",
      "content": "Previous question"
    },
    {
      "id": "msg-456",
      "role": "assistant",
      "content": "Previous answer"
    }
  ]
}
```

**Response**:
```json
{
  "answer": "The main topic is [1] about knowledge management [2].",
  "citations": ["[1]", "[2]"],
  "sources": [
    {
      "document": "Knowledge Management Guide",
      "excerpt": "Knowledge management is the process of creating, sharing...",
      "pageNumber": 5
    },
    {
      "document": "Enterprise Systems",
      "excerpt": "In enterprise environments, KM systems provide...",
      "pageNumber": 12
    }
  ]
}
```

### Agent Integration
- **Agent ID**: 695ce996a45696ac999e3deb
- **API Endpoint**: `https://api.studio.lyzr.ai/v1/agents/{AGENT_ID}/chat`
- **Authentication**: Bearer token via LYZR_API_KEY
- **Conversation Context**: Full history passed for context awareness

## Features Implementation

### Citations [1], [2]
- Automatically extracted from agent response
- Rendered as clickable pills
- Linked to source references
- Click opens source preview modal

### Source References
- Extracted from agent response metadata
- Shows document name, excerpt, page number
- Clickable cards open full source modal
- Organized as collapsible section

### Loading States
- Skeleton loaders for answer card and sources
- Pulsing animation for visual feedback
- "Searching knowledge base..." message
- Spinner button during search

### Conversation History
- Sidebar displays all user questions
- Click to restore that conversation point
- Clear history option
- Empty state when no messages

### Related Questions
- Auto-generated suggestions
- Clickable to search immediately
- Hover animations with arrow icons
- 3 questions displayed in responsive grid

## Error Handling

### User-Friendly Messages
- API errors display readable message
- Network failures handled gracefully
- Missing API key detected server-side
- Fallback response if agent unavailable

### Error Display
- Error messages appear in assistant message bubble
- User can retry with new search
- No console errors exposed to user

## Performance Optimizations

- Server-side API integration (no exposed keys)
- Client-side state management with React hooks
- Lazy-loaded modal components
- CSS animations use GPU acceleration
- Responsive images and icons from react-icons
- Skeleton loaders prevent layout shift

## Security Considerations

- **No OAuth/Auth**: Agent handles OAuth internally
- **API Key Protection**: LYZR_API_KEY only used server-side
- **No Sensitive Data**: Conversation data stored only in session state
- **HTTPS Ready**: Built for secure deployment

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 13+, Chrome Android 90+

## Troubleshooting

### Empty Results
- Check LYZR_API_KEY in .env.local
- Verify agent knowledge base is populated
- Check browser console for errors

### Missing Citations
- Agent response may not include citations
- Check API response in network tab
- Verify agent configuration in Lyzr Studio

### Sidebar Not Showing
- Ensure JavaScript is enabled
- Check mobile viewport (< 1024px)
- Try browser refresh

### API Errors
- Verify LYZR_API_KEY is set correctly
- Check API endpoint URL
- Review server logs for details

## Development

### Adding Features

1. **New Component**: Create in `/components/` directory
2. **New Page**: Create in `/app/` directory with default export
3. **API Route**: Create in `/app/api/` with POST/GET handlers
4. **Types**: Define TypeScript interfaces at top of files

### Styling
- Use Tailwind CSS classes
- Custom CSS in `globals.css` for special cases
- Maintain color scheme consistency

### Testing
```bash
npm run lint
# Create test files alongside components
```

## Deployment

### Vercel (Recommended)
```bash
vercel
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3333
CMD ["npm", "start"]
```

### Environment Variables Required
Set in deployment platform:
```
LYZR_API_KEY=your_key
NEXT_PUBLIC_AGENT_API_BASE=https://api.studio.lyzr.ai
```

## License

This project is built as a demonstration of Lyzr Agent integration.

## Support

For issues with:
- **Next.js**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Lyzr Agent**: Check Lyzr Studio dashboard and documentation

## Changelog

### v1.0 (Initial Release)
- Complete knowledge search interface
- Citation system with source references
- Conversation history with context
- Responsive mobile-first design
- Production-ready API integration
