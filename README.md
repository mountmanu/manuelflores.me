# StreamCalc - Streaming Royalty Calculator

A web-based streaming royalty calculator that helps independent artists understand their potential earnings from platforms like Spotify, Apple Music, YouTube Music, and more.

## Features

- **Real-time calculations** - Instant updates as you adjust inputs
- **Multiple platforms** - Compare rates across Spotify, Apple Music, YouTube Music, Amazon Music, Tidal, and Deezer
- **Location-based estimates** - See how audience geography affects earnings
- **Deal type support** - Calculate for self-released, indie label, or traditional label deals
- **Educational content** - Learn why streaming royalties vary and how the system works
- **Mobile responsive** - Works great on any device

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui + Radix UI
- **Animations:** Framer Motion
- **Charts:** Recharts
- **Language:** TypeScript

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
streamcalc/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page with calculator
│   ├── about/             # About page
│   └── layout.tsx         # Root layout
├── components/
│   ├── calculator/        # Calculator components
│   ├── education/         # Educational section components
│   ├── layout/            # Header, footer
│   └── ui/                # shadcn/ui components
├── data/                  # Platform rates, constants
├── hooks/                 # Custom React hooks
└── lib/                   # Utility functions, calculations
```

## Deployment

This project is configured for static export and can be deployed to any static hosting platform (Vercel, Netlify, GitHub Pages, etc.).

```bash
npm run build
# Output is in /out folder
```

## Author

**Manuel Flores**
Artist Relations professional with 6+ years in business development.

- Email: manuelfa92@gmail.com
- LinkedIn: [linkedin.com/in/manuel-flores-90653060](https://www.linkedin.com/in/manuel-flores-90653060/)

## License

MIT
