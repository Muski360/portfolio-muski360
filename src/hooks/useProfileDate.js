import { useSyncExternalStore } from 'react'

// Americana, SP (UTC−03:00). Schedule the next check at local midnight.
const offset = 3 * 60 * 60 * 1000
const day = 24 * 60 * 60 * 1000

function today() {
  return Math.floor((Date.now() - offset) / day)
}

function prerenderedDay() {
  if (typeof document === 'undefined') return today()
  return Number(document.querySelector('[data-day]').dataset.day)
}

function subscribe(refresh) {
  let timer
  function schedule() {
    clearTimeout(timer)
    timer = setTimeout(update, (today() + 1) * day + offset - Date.now())
  }
  function update() {
    refresh()
    schedule()
  }
  schedule()
  document.addEventListener('visibilitychange', update)
  return () => {
    clearTimeout(timer)
    document.removeEventListener('visibilitychange', update)
  }
}

export function useProfileDate() {
  const date = useSyncExternalStore(subscribe, today, prerenderedDay)
  const year = new Date(date * day).getUTCFullYear()
  const birthday = Date.UTC(year, 3, 27)
  const age = year - 2009 - (date * day < birthday ? 1 : 0)
  return { date, year, age }
}
