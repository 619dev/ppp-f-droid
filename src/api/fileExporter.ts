import { Capacitor, registerPlugin } from '@capacitor/core'

export type ExportableFile = { fileName: string } & ({ url: string } | { stagedId: string })

interface FileExporterPlugin {
  beginStaging(): Promise<{ id: string }>
  appendStaged(options: { id: string; data: string }): Promise<void>
  discardStaged(options: { id: string }): Promise<void>
  exportFiles(options: { files: ExportableFile[]; authorization?: string }): Promise<{
    saved: number
    failed: number
    cancelled: boolean
  }>
}

const FileExporter = registerPlugin<FileExporterPlugin>('FileExporter')

export function canExportFilesNatively(): boolean {
  return Capacitor.getPlatform() === 'android'
}

export async function exportFilesNatively(files: ExportableFile[]) {
  const token = localStorage.getItem('token')
  return FileExporter.exportFiles({
    files,
    authorization: token ? `Bearer ${token}` : undefined,
  })
}

export async function stageFileForNativeExport(blob: Blob, fileName: string) {
  const { id } = await FileExporter.beginStaging()
  const discard = () => FileExporter.discardStaged({ id }).catch(() => undefined)
  try {
    const chunkSize = 512 * 1024
    for (let offset = 0; offset < blob.size; offset += chunkSize) {
      const bytes = new Uint8Array(await blob.slice(offset, offset + chunkSize).arrayBuffer())
      let binary = ''
      for (let index = 0; index < bytes.length; index += 0x8000) {
        binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000))
      }
      await FileExporter.appendStaged({ id, data: btoa(binary) })
    }
    return { file: { fileName, stagedId: id }, discard }
  } catch (error) {
    await discard()
    throw error
  }
}
