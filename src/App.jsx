import { useEffect, useState } from 'react'
import './App.css'

function formatViews(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K'
  return n
}

function timeAgo(dateStr) {
  const diff = Math.floor((Date.now() - new Date(dateStr)) / 1000)
  if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`
  if (diff < 2592000) return `${Math.floor(diff / 86400)} days ago`
  if (diff < 31536000) return `${Math.floor(diff / 2592000)} months ago`
  return `${Math.floor(diff / 31536000)} years ago`
}

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-thumb" />
      <div className="skeleton-info">
        <div className="skeleton-line" />
        <div className="skeleton-line" />
        <div className="skeleton-line short" />
        <div className="skeleton-line shorter" />
      </div>
    </div>
  )
}

function VideoCard({ video }) {
  const { snippet, statistics, id } = video.items
  const thumb = snippet.thumbnails?.medium?.url || snippet.thumbnails?.default?.url
  const videoUrl = `https://www.youtube.com/watch?v=${id}`

  return (
    <a className="card" href={videoUrl} target="_blank" rel="noreferrer">
      <div className="thumb-wrap">
        <img src={thumb} alt={snippet.title} loading="lazy" />
      </div>
      <div className="info">
        <p className="title">{snippet.title}</p>
        <p className="channel">{snippet.channelTitle}</p>
        <p className="meta">
          {formatViews(statistics?.viewCount ?? 0)} views · {timeAgo(snippet.publishedAt)}
        </p>
      </div>
    </a>
  )
}

export default function App() {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://api.freeapi.app/api/v1/public/youtube/videos')
      .then(r => r.json())
      .then(data => setVideos(data?.data?.data?.filter(v => v?.items?.snippet) ?? []))
      .catch(() => setError('Failed to load videos.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="app">
      <header>
        <span className="logo">
          <span className="logo-icon">YT</span>
          YouTube
        </span>
      </header>
      <main>
        {error && <p className="status error">{error}</p>}
        {loading ? (
          <div className="skeleton-grid">
            {Array.from({ length: 10 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <div className="grid">
            {videos.map(v => <VideoCard key={v.items.id} video={v} />)}
          </div>
        )}
      </main>
    </div>
  )
}
