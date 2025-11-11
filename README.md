# 🎙️ Upepo Voices

**Where Cloud Builders & Dreamers Share Their Journeys**

Upepo Voices is a modern, elegant web platform that amplifies the voices of cloud and tech professionals. Built with Next.js 14, TypeScript, Tailwind CSS, and Sanity CMS.

![Upepo Voices](https://via.placeholder.com/1200x400/8b5cf6/ffffff?text=Upepo+Voices)

## ✨ Features

- 🏠 **Homepage** - Elegant landing with mission statement and featured content
- 📝 **Blog/Stories** - Interviews, spotlight stories, and tech insights
- 🎙️ **Podcast Player** - "From Cloud to Code" audio series
- 🎥 **Video Embeds** - YouTube/Vimeo integration for tech talks
- 📮 **Story Submission** - Community members can share their journeys
- 📬 **Newsletter** - Weekly insights and updates
- 🔍 **Search** - Find content across all categories
- 🎨 **Elegant Design** - Dusk lilac & indigo color scheme, desktop-first
- 📱 **Responsive** - Beautiful on all devices
- ⚡ **Fast** - Optimized performance with Next.js 14
- 🎛️ **CMS** - Easy content management with Sanity

## 🎯 Content Categories

1. **Interviews & Conversations** - Tech professionals sharing experiences
2. **Podcast Series** - "From Cloud to Code" audio journeys
3. **Tech Talks** - Security, architecture, DevOps discussions
4. **Spotlight Stories** - Personal career journeys and advice
5. **Community Highlights** - Celebrating contributors and learners

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Sanity account (free at [sanity.io](https://www.sanity.io))

### Installation

1. **Install dependencies:**
```powershell
npm install
```

2. **Set up environment variables:**
```powershell
Copy-Item .env.local.example .env.local
```

Then edit `.env.local` with your Sanity credentials:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_API_TOKEN=your_api_token
```

3. **Run the development server:**
```powershell
npm run dev
```

4. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Design System

### Colors

- **Primary**: Dusk Lilac (`#8b5cf6`) to Indigo (`#6d28d9`)
- **Accent**: Light purple variations
- **Background**: Clean whites with subtle gradients

### Typography

- **Display Font**: Playfair Display (headings)
- **Body Font**: Inter (body text)

### Components

- **Buttons**: Primary (gradient) & Secondary (outlined)
- **Cards**: Elevated with hover effects
- **Glass Cards**: Frosted glass effect with backdrop blur

## 📁 Project Structure

```
Upepo-Voices/
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── globals.css        # Global styles
│   ├── stories/           # Stories pages
│   ├── podcasts/          # Podcast pages
│   ├── tech-talks/        # Tech talks pages
│   ├── community/         # Community pages
│   └── submit/            # Submission form
├── components/
│   ├── home/              # Homepage components
│   │   ├── Hero.tsx
│   │   ├── Mission.tsx
│   │   ├── Categories.tsx
│   │   ├── FeaturedContent.tsx
│   │   └── LatestPodcasts.tsx
│   ├── layout/            # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── shared/            # Shared components
│       └── Newsletter.tsx
├── lib/
│   ├── sanity.ts          # Sanity client
│   └── utils.ts           # Utility functions
├── public/                # Static assets
└── sanity/                # Sanity Studio (to be set up)
```

## 🎛️ Setting Up Sanity CMS

### 1. Create a Sanity Project

```powershell
npm install -g @sanity/cli
sanity init
```

Choose:
- Create new project
- Use default dataset: `production`
- Output path: `./sanity`

### 2. Define Content Schemas

Create these schemas in `sanity/schemas/`:

- **story.ts** - Blog posts, interviews, spotlights
- **podcast.ts** - Podcast episodes
- **techTalk.ts** - Video tech talks
- **author.ts** - Content authors
- **category.ts** - Content categories

### 3. Deploy Sanity Studio

```powershell
cd sanity
sanity deploy
```

Your CMS will be available at `https://your-project.sanity.studio`

## 🔧 Available Scripts

```powershell
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **CMS**: Sanity.io
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Media Player**: React Player

## 🌟 Key Features Implementation

### Podcast Player
Uses `react-player` for audio playback with custom controls.

### Video Embeds
Supports YouTube and Vimeo with responsive embeds.

### Newsletter
Ready for integration with Mailchimp, ConvertKit, or custom API.

### Search
Client-side search with filtering across all content types.

### Submission Form
Community members can submit their stories for review.

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Deploy to Netlify

1. Push code to GitHub
2. Connect to [Netlify](https://netlify.com)
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
4. Add environment variables
5. Deploy!

## 🤝 Contributing

Contributions are welcome! This platform is built to celebrate community voices.

## 📄 License

MIT License - feel free to use this for your own projects!

## 💬 Support

For questions or support, open an issue or reach out to the community.

---

**Made with ♥ for the tech community**

*Wind carries voices — Upepo amplifies them.* 🌬️✨
