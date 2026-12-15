export async function saveAttachmentBlob(blob: Blob, requestedName?: string, fileType?: string) {
  const fileName = (requestedName || 'attachment').replace(/[\\/:*?"<>|]/g, '_')

  // Browser/PWA path.
  if (typeof File !== 'undefined' && navigator.share) {
    const file = new File([blob], fileName, { type: fileType || blob.type || 'application/octet-stream' })
    if (!navigator.canShare || navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: fileName })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
  }

  const objectUrl = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = objectUrl
  anchor.download = fileName
  anchor.style.display = 'none'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000)
}
