import { useEffect } from 'react'

export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return
    const { body } = document
    const previous = body.dataset.locked
    body.dataset.locked = 'true'
    return () => {
      if (previous === undefined) delete body.dataset.locked
      else body.dataset.locked = previous
    }
  }, [locked])
}
