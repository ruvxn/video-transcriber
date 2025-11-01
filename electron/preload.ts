import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  getAudioSources: () => ipcRenderer.invoke('get-audio-sources'),
  requestMicPermission: () => ipcRenderer.invoke('request-mic-permission'),
  onTranscriptionUpdate: (callback: (text: string) => void) => {
    ipcRenderer.on('transcription-update', (_event, text) => callback(text))
  }
})
