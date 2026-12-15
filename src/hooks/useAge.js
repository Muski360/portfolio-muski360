import { useEffect, useState } from 'react'

// April 27 at midnight in Americana (UTC−03:00).
function birthday(year) {
    return Date.UTC(year, 3, 27, 3)
}

function currentAge() {
    const now = new Date()
    const year = now.getUTCFullYear()
    return year - 2009 - (now < birthday(year) ? 1 : 0)
}

export function useAge() {
    // Match the prerendered HTML on the first render, even after a birthday.
    const [age, setAge] = useState(() => {
        const initial = typeof document !== 'undefined' && document.querySelector('[data-age]')
        return initial ? Number(initial.dataset.age) : currentAge()
    })

    useEffect(() => {
        let timer
        function refresh() {
            clearTimeout(timer)
            const nextAge = currentAge()
            setAge(nextAge)
            const remaining = birthday(2009 + nextAge + 1) - Date.now()
            timer = setTimeout(refresh, Math.min(remaining, 86_400_000))
        }
        refresh()
        document.addEventListener('visibilitychange', refresh)
        return () => {
            clearTimeout(timer)
            document.removeEventListener('visibilitychange', refresh)
        }
    }, [])

    return age
}