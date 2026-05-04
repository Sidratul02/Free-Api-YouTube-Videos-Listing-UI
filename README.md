# YouTube Videos Listing UI

A YouTube-style video listing interface built with React and Vite, powered by the [FreeAPI](https://freeapi.app) public YouTube videos endpoint.

![demo page](<Screenshot (274).png>)
## Features

- Fetches and displays videos from the FreeAPI YouTube Videos API
- Paginated browsing with Prev/Next controls (16 pages, 10 videos per page)
- Responsive grid layout (auto-fill, min 300px per card)
- Skeleton shimmer loader while fetching data
- Video cards with thumbnail, title, channel name, view count, and relative time
- Clicking a card opens the video on YouTube
- Dark theme UI with hover animations

## Tech Stack

- React 19
- Vite
- Plain CSS

## API

```
GET https://api.freeapi.app/api/v1/public/youtube/videos?page=1
```

## Getting Started

**Install dependencies:**
```bash
npm install
```

**Run locally:**
```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

**Build for production:**
```bash
npm run build
```
