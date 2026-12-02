import { useCallback, useEffect, useState } from 'react'

export function readPersistentValue(key, fallbackValue) {
  if (typeof window === 'undefined') return fallbackValue

  try {
    const storedValue = window.localStorage.getItem(key)
    if (!storedValue) return fallbackValue
    return JSON.parse(storedValue)
  } catch (error) {
    console.error(`Could not read local demo data for "${key}".`, error)
    return fallbackValue
  }
}

export function usePersistentState(key, initialValue) {
  const [value, setValue] = useState(() => readPersistentValue(key, initialValue))
  const [storageError, setStorageError] = useState('')
  const updateValue = useCallback((nextValue) => {
    setStorageError('')
    setValue(nextValue)
  }, [])

  useEffect(() => {
    function handleStorageError(event) {
      if (event.detail.key === key) setStorageError(event.detail.message)
    }

    window.addEventListener('horizon:storage-error', handleStorageError)
    return () => window.removeEventListener('horizon:storage-error', handleStorageError)
  }, [key])

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
      window.dispatchEvent(new CustomEvent('horizon:storage-change', {
        detail: { key, value },
      }))
    } catch (error) {
      console.error(`Could not save local demo data for "${key}".`, error)
      window.dispatchEvent(new CustomEvent('horizon:storage-error', {
        detail: { key, message: 'This browser could not save the latest changes locally.' },
      }))
    }
  }, [key, value])

  return [value, updateValue, storageError]
}
