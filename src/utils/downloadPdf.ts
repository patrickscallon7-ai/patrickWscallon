/**
 * Triggers a reliable client-side PDF download via fetch + Blob URL so links
 * avoid navigating the current frame or opening blank plugin windows.
 * Returns true if the download trigger succeeded, false on failure.
 */
export async function triggerPdfDownload(url: string, filename: string): Promise<boolean> {
  try {
    const res = await fetch(url, { cache: 'no-cache' });
    if (!res.ok) return false;
    const blob = await res.blob();
    const pdfBlob =
      blob.type === 'application/pdf' ? blob : new Blob([blob], { type: 'application/pdf' });
    const objectUrl = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 4000);
    return true;
  } catch {
    return false;
  }
}
