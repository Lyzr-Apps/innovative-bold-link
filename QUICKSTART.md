# Quick Start Guide - Knowledge Search Assistant

Get the application running in 5 minutes.

## Prerequisites

- Node.js 18+ installed
- Lyzr API key (from Lyzr Studio)

## 1. Setup Environment Variables

```bash
# Copy the example file
cp .env.example .env.local

# Edit .env.local and add your API key
LYZR_API_KEY=your_api_key_here
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Run Development Server

```bash
npm run dev
```

The app will be available at: **http://localhost:3333**

## 4. Test the Application

1. Open http://localhost:3333 in your browser
2. You should see the Knowledge Search Assistant with:
   - Deep blue header with "K" logo
   - "What would you like to know?" welcome message
   - Search bar at the bottom
3. Type a question about your documents
4. Press Enter or click Search
5. Wait for the response with citations

## What You'll See

### On First Load
```
[Header with blue background]

    What would you like to know?

    Ask questions about your documents
    and get instant, cited answers.

    [Search bar at bottom]
```

### After Searching
```
[Your question in blue bubble]

[Answer with [1] citations like this]

[1] Source Document Name
    Relevant excerpt preview

[Related Questions]
- Can you elaborate on this?
- What are the key points?
```

## Troubleshooting

### Page shows "Ready to Build Something Amazing!"
- You may be running the old page.tsx
- Clear browser cache (Cmd+Shift+R or Ctrl+Shift+R)
- Restart dev server: Stop with Ctrl+C, run `npm run dev` again

### API errors in console
- Check LYZR_API_KEY is set in .env.local
- Verify the key is correct from Lyzr Studio
- Restart dev server after changing .env.local
- Check server logs for detailed error messages

### Sidebar not visible on mobile
- This is expected! Sidebar is hidden on mobile
- Click the menu icon (three lines) to open it
- Tap outside or click X to close

### Citations not showing in response
- The agent may not have configured the knowledge base yet
- Check Lyzr Studio dashboard
- Verify agent is set up with documents

## Next Steps

### Development
- Modify components in `/components/`
- Update styles in `/app/globals.css`
- Add API routes in `/app/api/`
- See IMPLEMENTATION_GUIDE.md for detailed docs

### Customization

**Change header color:**
Edit `/components/Header.tsx` line 7:
```jsx
className="...from-blue-900 to-blue-800..."  // Change to your colors
```

**Change button color:**
Edit `/components/SearchBar.tsx` line 63:
```jsx
className="...bg-blue-900..." // Change to your color
```

**Add more suggestions:**
Edit `/components/RelatedQuestions.tsx` lines 11-17:
```typescript
const questions = [
  'Can you elaborate on this?',
  'What are the key points?',
  'Your custom question here?',  // Add this
]
```

## Deployment

### To Vercel (Easiest)
```bash
npm i -g vercel
vercel
```
Then set environment variables in Vercel dashboard.

### To Other Platforms
1. Build: `npm run build`
2. Start: `npm start`
3. Set environment variables in platform settings
4. Deploy the `.next` folder

## Key Files

| File | Purpose |
|------|---------|
| `/app/page.tsx` | Main search interface |
| `/app/layout.tsx` | App header & layout |
| `/app/api/chat/route.ts` | Agent API integration |
| `/components/Header.tsx` | App branding |
| `/components/SearchBar.tsx` | Search input |
| `/components/ResultCard.tsx` | Answer display |
| `/components/Sidebar.tsx` | Conversation history |

## Environment Variables

```env
# Required
LYZR_API_KEY=your_api_key_from_lyzr_studio

# Optional (defaults provided)
NEXT_PUBLIC_AGENT_API_BASE=https://api.studio.lyzr.ai
```

## Common Commands

```bash
# Start development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Check for linting issues
npm run lint
```

## Agent Details

- **Agent ID**: 695ce996a45696ac999e3deb
- **Agent Name**: Knowledge Search Agent
- **Purpose**: Search documents and provide cited answers

## Features Working Out of the Box

- Search any question about your documents
- Get AI-powered answers with citations
- Click citations to see full source
- View conversation history in sidebar
- Copy answer text to clipboard
- Ask follow-up questions with context
- Responsive design (mobile, tablet, desktop)
- Loading skeleton states
- Error handling

## Need Help?

1. Check KNOWLEDGE_SEARCH_README.md for detailed docs
2. Review IMPLEMENTATION_GUIDE.md for architecture
3. Check browser console for error messages
4. Verify Lyzr Studio setup and API key

## That's It!

You now have a fully functional Knowledge Search Assistant. Start typing questions and enjoy AI-powered document search with citations!

For more information, see:
- KNOWLEDGE_SEARCH_README.md - Full documentation
- IMPLEMENTATION_GUIDE.md - Technical details
