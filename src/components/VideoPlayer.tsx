import { useRef } from 'react'
import './VideoPlayer.css'

interface VideoPlayerProps {
  videoSrc: string | null
  onVideoSelect: (file: File) => void
}

function VideoPlayer({ videoSrc, onVideoSelect }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('video/')) {
      onVideoSelect(file)
    }
  }

  const handleSelectVideo = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="video-player">
      {videoSrc ? (
        <video
          ref={videoRef}
          src={videoSrc}
          controls
          className="video-element"
        >
          Your browser does not support the video tag.
        </video>
      ) : (
        <div className="video-placeholder">
          <div className="placeholder-content">
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            <h3>No Video Loaded</h3>
            <p>Select a video file to begin transcription</p>
            <button onClick={handleSelectVideo} className="select-video-btn">
              Select Video File
            </button>
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      {videoSrc && (
        <button onClick={handleSelectVideo} className="change-video-btn">
          Change Video
        </button>
      )}
    </div>
  )
}

export default VideoPlayer
