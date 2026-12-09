import { useEffect } from 'react'

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} · LBS CII` : 'L.B.S. Center for Innovation & Incubation (LBS CII)'
  }, [title])
}
