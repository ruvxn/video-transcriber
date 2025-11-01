import { useState, useRef, useEffect } from 'react'
import VideoPlayer from './components/VideoPlayer'
import TranscriptEditor from './components/TranscriptEditor'
import Controls from './components/Controls'
import { TranscriptionService } from './services/transcription'
import { ExportService } from './services/export'
import './App.css'

interface Transcript {
  id: string
  timestamp: number
  text: string
}

function App() {
  const [transcripts, setTranscripts] = useState<Transcript[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [currentTranscript, setCurrentTranscript] = useState('')
  const [videoFile, setVideoFile] = useState<string | null>(null)

  const transcriptionService = useRef<TranscriptionService | null>(null)
  const exportService = useRef(new ExportService())

  useEffect(() => {
    transcriptionService.current = new TranscriptionService()

    // Load saved transcripts from localStorage
    const saved = localStorage.getItem('transcripts')
    if (saved) {
      setTranscripts(JSON.parse(saved))
    }

    return () => {
      transcriptionService.current?.stop()
    }
  }, [])

  const handleStartRecording = async () => {
    try {
      await transcriptionService.current?.start((text) => {
        setCurrentTranscript(prev => prev + ' ' + text)
      })
      setIsRecording(true)
    } catch (error) {
      console.error('Failed to start recording:', error)
      alert('Failed to start recording. Please check permissions.')
    }
  }

  const handleStopRecording = () => {
    transcriptionService.current?.stop()
    setIsRecording(false)

    if (currentTranscript.trim()) {
      const newTranscript: Transcript = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        text: currentTranscript.trim()
      }

      const updated = [...transcripts, newTranscript]
      setTranscripts(updated)
      localStorage.setItem('transcripts', JSON.stringify(updated))
      setCurrentTranscript('')
    }
  }

  const handleTranscriptEdit = (id: string, newText: string) => {
    const updated = transcripts.map(t =>
      t.id === id ? { ...t, text: newText } : t
    )
    setTranscripts(updated)
    localStorage.setItem('transcripts', JSON.stringify(updated))
  }

  const handleTranscriptDelete = (id: string) => {
    const updated = transcripts.filter(t => t.id !== id)
    setTranscripts(updated)
    localStorage.setItem('transcripts', JSON.stringify(updated))
  }

  const handleExport = async () => {
    if (transcripts.length === 0 && !currentTranscript) {
      alert('No transcripts to export')
      return
    }

    try {
      const allTranscripts = [...transcripts]
      if (currentTranscript.trim()) {
        allTranscripts.push({
          id: 'current',
          timestamp: Date.now(),
          text: currentTranscript.trim()
        })
      }

      await exportService.current.exportToDocx(allTranscripts)
      alert('Transcript exported successfully!')
    } catch (error) {
      console.error('Export failed:', error)
      alert('Failed to export transcript')
    }
  }

  const handleVideoSelect = (file: File) => {
    const url = URL.createObjectURL(file)
    setVideoFile(url)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Video Transcriber</h1>
        <p>Transcribe videos with local Whisper AI</p>
      </header>

      <div className="app-container">
        <div className="video-section">
          <VideoPlayer videoSrc={videoFile} onVideoSelect={handleVideoSelect} />

          <Controls
            isRecording={isRecording}
            onStartRecording={handleStartRecording}
            onStopRecording={handleStopRecording}
            onExport={handleExport}
          />
        </div>

        <div className="transcript-section">
          <TranscriptEditor
            transcripts={transcripts}
            currentTranscript={currentTranscript}
            onEdit={handleTranscriptEdit}
            onDelete={handleTranscriptDelete}
            isRecording={isRecording}
          />
        </div>
      </div>
    </div>
  )
}

export default App
