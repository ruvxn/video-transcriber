export interface ElectronAPI {
  getAudioSources: () => Promise<Electron.DesktopCapturerSource[]>
  requestMicPermission: () => Promise<boolean>
  onTranscriptionUpdate: (callback: (text: string) => void) => void
}

declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
}
