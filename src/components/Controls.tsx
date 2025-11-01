import './Controls.css'

interface ControlsProps {
  isRecording: boolean
  onStartRecording: () => void
  onStopRecording: () => void
  onExport: () => void
}

function Controls({
  isRecording,
  onStartRecording,
  onStopRecording,
  onExport
}: ControlsProps) {
  return (
    <div className="controls">
      <div className="recording-controls">
        {!isRecording ? (
          <button
            onClick={onStartRecording}
            className="control-btn record-btn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="8" />
            </svg>
            Start Transcription
          </button>
        ) : (
          <button
            onClick={onStopRecording}
            className="control-btn stop-btn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="6" width="12" height="12" />
            </svg>
            Stop Transcription
          </button>
        )}

        {isRecording && (
          <div className="recording-indicator">
            <span className="pulse-dot"></span>
            Recording...
          </div>
        )}
      </div>

      <button onClick={onExport} className="control-btn export-btn">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Export to Word
      </button>
    </div>
  )
}

export default Controls
