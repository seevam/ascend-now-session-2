# Ascend Now Career Discovery Platform - Session 2

A comprehensive career exploration platform featuring two interactive activities to help students discover career paths that match their interests.

## 🎯 Project Overview

Session 2 consists of two main activities:

### Activity 3: Career Cluster Navigator 🗺️
Explore 16 career clusters based on U.S. Department of Education classifications:
- Interactive cluster exploration with detailed information
- Match scores based on Session 1 interests (if available)
- Sample careers, skills, and education paths for each cluster
- Badge system for achievements
- Top 3 selection with reasoning
- PDF export and shareable results

### Activity 4: Career Concepts Sorting Game 🎮
Master the difference between jobs, careers, vocations, passions, and hobbies:
- 25 scenario cards to sort
- Drag-and-drop gameplay
- Immediate feedback with explanations
- Scoring system with ranks
- Personal insights generation
- PDF export and shareable results

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Git

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd ascend-now-session-2

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
ascend-now-session-2/
├── app/
│   ├── activities/
│   │   ├── career-clusters/        # Activity 3
│   │   │   ├── page.tsx           # Landing & main interface
│   │   │   ├── results/           # Results page
│   │   │   └── view/              # Shared results view
│   │   └── career-concepts/        # Activity 4
│   │       ├── page.tsx           # Game interface
│   │       ├── results/           # Score & insights
│   │       └── view/              # Shared results view
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                    # Home page
├── components/
│   ├── ui/                         # shadcn/ui components
│   ├── career-clusters/            # Activity 3 components
│   ├── career-concepts/            # Activity 4 components
│   └── shared/                     # Shared components
├── contexts/                       # React contexts
├── lib/                            # Utility functions
│   ├── session-data.ts            # Cross-session data handling
│   ├── badge-system.ts            # Badge logic
│   └── scoring-system.ts          # Game scoring
├── types/                          # TypeScript definitions
├── data/                           # JSON data files
│   ├── career-clusters.json       # 16 career clusters
│   └── concept-scenarios.json     # 25 sorting cards
└── public/                         # Static assets
```

## 🎨 Features

### Session Integration
- Imports Session 1 interest profile data
- Calculates cluster match scores based on interests
- Cross-session data persistence
- URL-based data sharing

### Gamification
- **Badges**: Explorer, Connector, Decision Maker, Career Curious
- **Progress Tracking**: Visual progress bars and counters
- **Achievements**: Earn badges for milestones
- **Celebrations**: Confetti animations on completion

### Data Persistence
- LocalStorage for client-side persistence
- Auto-save progress
- 90-day data retention
- Export to PDF

### Sharing
- Generate shareable URLs with compressed data
- View-only shared results pages
- Copy-to-clipboard functionality

## 🗂️ Data Structure

### Career Clusters (16 Total)
Each cluster includes:
- Name, icon, and descriptions
- 3-5 sample careers with details
- Typical skills and work environments
- Education paths
- Related Session 1 interests
- Salary ranges and growth outlook

### Career Concept Cards (25 Total)
Each card includes:
- Title and description
- Correct category (job/career/vocation/passion/hobby)
- Difficulty level (easy/medium/hard)
- Explanation
- Fun facts

## 🧪 Development

### Available Scripts

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```

### Environment Variables

Create a `.env.local` file:

```env
# Feature Flags
NEXT_PUBLIC_ENABLE_CAREER_CLUSTERS=true
NEXT_PUBLIC_ENABLE_CAREER_CONCEPTS=true

# Analytics (optional)
NEXT_PUBLIC_TRACK_CLUSTER_EXPLORATION=true
NEXT_PUBLIC_TRACK_GAME_PERFORMANCE=true
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

```bash
# Or use Vercel CLI
npm install -g vercel
vercel
```

### Environment Setup
- Set environment variables in Vercel dashboard
- Configure custom domain (optional)
- Enable analytics

## 🎯 User Flow

### Activity 3: Career Clusters
1. **Landing** → Check for Session 1 data
2. **Explore** → Browse 16 clusters in grid
3. **Details** → View cluster information in modal
4. **Favorite** → Mark 3+ clusters as favorites
5. **Select Top 3** → Choose and explain top 3
6. **Results** → View selections and badges
7. **Export/Share** → Download PDF or share URL

### Activity 4: Career Concepts
1. **Landing** → Learn concept definitions
2. **Tutorial** → Review 5 categories
3. **Sort** → Drag 25 cards to categories
4. **Feedback** → See immediate results per card
5. **Score** → View final score and rank
6. **Insights** → Review performance insights
7. **Export/Share** → Download PDF or share URL

## 📊 Technical Decisions

### Why Next.js 14?
- App Router for modern React patterns
- Server and client components
- Built-in optimizations
- Easy deployment

### Why Client-Side Only?
- No authentication needed
- Fast initial load
- Works offline after first visit
- Simple deployment

### Why LocalStorage?
- No backend required
- Instant persistence
- Privacy-friendly
- Easy to implement

### Why shadcn/ui?
- Accessible components
- Customizable with Tailwind
- Copy-paste simplicity
- Type-safe

## 🔒 Privacy

- **No tracking**: Optional analytics only
- **No accounts**: Standalone activities
- **Local storage**: Data stays on user's device
- **Optional sharing**: User controls URL sharing

## 🐛 Troubleshooting

### Data not persisting?
- Check browser localStorage is enabled
- Clear old data: `localStorage.clear()`
- Check browser console for errors

### Match scores not showing?
- Ensure Session 1 data exists in localStorage
- Check data format matches expected structure

### PDF export not working?
- Ensure jspdf and html2canvas are installed
- Check browser console for errors

## 📝 Content Management

### Adding/Editing Clusters
Edit `data/career-clusters.json`:
- Follow existing structure
- Include all required fields
- Validate JSON format

### Adding/Editing Concept Cards
Edit `data/concept-scenarios.json`:
- Maintain balanced difficulty distribution
- Ensure clear explanations
- Include fun facts for engagement

## 🤝 Contributing

This is a private project for Ascend Now. For questions or issues:
1. Check existing documentation
2. Review specification document
3. Contact project owner

## 📄 License

Proprietary - Ascend Now Career Discovery Platform
Copyright © 2025 Ascend Now

## 🎓 Credits

- **Specification**: Comprehensive developer spec document
- **Design**: Based on U.S. Department of Education career clusters
- **Technology**: Next.js, React, TypeScript, Tailwind CSS, shadcn/ui

## 📞 Support

For technical support or questions, please contact the development team.

---

**Version**: 1.0
**Last Updated**: November 2025
**Target Launch**: Q1 2026
