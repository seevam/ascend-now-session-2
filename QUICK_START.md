# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 What You'll See

### Home Page
Two activity cards:
- **🗺️ Career Cluster Navigator** (Activity 3)
- **🎮 Career Concepts Challenge** (Activity 4)

### Activity 3: Career Cluster Navigator
Click to start exploring:

1. **Landing Page**: Check for Session 1 data import
2. **Explorer Grid**: Browse 16 career clusters
3. **Cluster Details**: Click any cluster to see:
   - Overview with full description
   - Sample careers with salaries
   - Required skills and education
4. **Favorite Clusters**: Star your favorites
5. **Progress Tracking**: See badges earned
6. **Top 3 Selection**: (Coming soon - placeholder page)

### Activity 4: Career Concepts Game
Shows placeholder page with game overview.

## ✅ What's Working

- ✅ Complete cluster exploration
- ✅ Match scores (if Session 1 data present)
- ✅ Favorite/unfavorite clusters
- ✅ Badge earning system
- ✅ Progress tracking
- ✅ Auto-save to localStorage
- ✅ Responsive design

## 🧪 Testing Session 1 Integration

To test the Session 1 integration, open browser console and run:

```javascript
// Add fake Session 1 data
localStorage.setItem('ascend_interest_quest_v1', JSON.stringify({
  data: {
    finalResults: {
      topThree: [
        { category: 'arts_creativity' },
        { category: 'stem_technology' },
        { category: 'social_impact' }
      ],
      allScores: {
        arts_creativity: 85,
        stem_technology: 78,
        social_impact: 72,
        business_entrepreneurship: 65,
        health_wellness: 60,
        communication_media: 75,
        environment_nature: 55,
        leadership_management: 70
      }
    }
  }
}));

// Reload the page to see match scores
location.reload();
```

You should now see match scores (percentages) on relevant cluster cards!

## 🗑️ Clear Data

To reset and start fresh:

```javascript
localStorage.clear();
location.reload();
```

## 📂 Project Structure

```
ascend-now-session-2/
├── app/                      # Next.js pages
│   ├── page.tsx             # Home page
│   └── activities/
│       ├── career-clusters/  # Activity 3
│       └── career-concepts/  # Activity 4
├── components/              # React components
│   ├── ui/                 # shadcn/ui components
│   ├── career-clusters/    # Activity 3 components
│   └── career-concepts/    # Activity 4 components
├── contexts/               # React Context providers
├── lib/                    # Utility functions
├── types/                  # TypeScript definitions
├── data/                   # JSON data files
│   ├── career-clusters.json    # 16 clusters
│   └── concept-scenarios.json  # 25 cards
└── public/                # Static assets
```

## 🎯 Key Files to Explore

1. **data/career-clusters.json** - All 16 career clusters with full details
2. **data/concept-scenarios.json** - 25 sorting game cards
3. **contexts/career-clusters-context.tsx** - State management for Activity 3
4. **components/career-clusters/cluster-explorer.tsx** - Main explorer interface
5. **lib/badge-system.ts** - Badge earning logic

## 🐛 Common Issues

### "Module not found" errors
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 already in use
```bash
# Use a different port
npm run dev -- -p 3001
```

### TypeScript errors
```bash
# Run type check
npm run type-check
```

## 📚 Documentation

- **README.md** - Full project documentation
- **IMPLEMENTATION_STATUS.md** - Detailed progress tracking
- **Specification Document** (provided separately) - Complete requirements

## 🆘 Need Help?

1. Check the README.md for comprehensive documentation
2. Review IMPLEMENTATION_STATUS.md for what's complete vs pending
3. Inspect browser console for any errors
4. Check network tab for data loading issues

## 🎨 Customization

### Change Colors
Edit `tailwind.config.ts` and `app/globals.css`

### Add More Clusters
Edit `data/career-clusters.json` - follow existing structure

### Add More Concept Cards
Edit `data/concept-scenarios.json` - maintain difficulty balance

## 🚢 Building for Production

```bash
# Build
npm run build

# Start production server
npm start
```

## 📦 Deployment

Ready to deploy to:
- Vercel (recommended)
- Netlify
- Any Node.js hosting

See README.md for deployment instructions.

---

**Enjoy exploring!** 🎉
