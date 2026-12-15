import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase } from './supabase'
import {
  guestStorageAvailable,
  makeSession,
  readGuestSessions,
  saveGuestSessions,
  todayJapan,
} from './study'

import { assign } from './course'
const localPlanKey = (uid, day) => 'dl-course-v2:' + uid + ':' + day

async function fetchSessions(uid, day, memory) {
  if (uid === 'guest') {
    const rows = memory ? [...memory.current] : readGuestSessions()
    if (!rows.some((r) => r.study_date === day)) {
      rows.unshift(makeSession(uid, day, rows))
    }
    const current = rows.find((s) => s.study_date === day)
    if (!current.programming) {
      current.programming = assign(current, rows)
      if (memory) memory.current = rows
      else saveGuestSessions(rows)
    }
    return rows.sort((a, b) => b.study_date.localeCompare(a.study_date))
  }
  async function query() {
    const { data, error } = await supabase
      .from('daily_sessions')
      .select('*')
      .eq('user_id', uid)
      .order('study_date', { ascending: false })
    if (error) throw error
    return data ?? []
  }
  let rows = await query()
  if (!rows.some((s) => s.study_date === day)) {
    const { error } = await supabase
      .from('daily_sessions')
      .upsert(makeSession(uid, day, rows), { onConflict: 'user_id,study_date', ignoreDuplicates: true })
    if (error) throw error
    rows = await query()
  }
  const current = rows.find((s) => s.study_date === day)
  if (!current) return rows
  const localOnly = !Object.hasOwn(current, 'programming')
  const needsPlan = !current.programming
  for (const row of rows) {
    if (!row.programming && guestStorageAvailable()) {
      const fallback = localStorage.getItem(localPlanKey(uid, row.study_date))
      if (fallback) row.programming = JSON.parse(fallback)
    }
  }
  current.programming = assign(current, rows)
  if (localOnly) {
    current.localOnly = true
    if (guestStorageAvailable())
      localStorage.setItem(localPlanKey(uid, day), JSON.stringify(current.programming))
  } else if (needsPlan) {
    const { error } = await supabase
      .from('daily_sessions')
      .update({ programming: current.programming })
      .eq('user_id', uid)
      .eq('study_date', day)
      .is('programming', null)
    if (error) throw error
  }
  return rows
}

export function useSessions(uid) {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [today, setToday] = useState(todayJapan)
  const [temporary] = useState(() => uid === 'guest' && !guestStorageAvailable())
  const memory = useRef([])
  const version = useRef(0)
  const busy = useRef(false)

  const load = useCallback(async () => {
    const request = ++version.current
    setLoading(true)
    setError('')
    try {
      const rows = await fetchSessions(uid, today, temporary ? memory : null)
      if (!rows.some((s) => s.study_date === today)) throw new Error('今日の学習記録が見つかりません。')
      if (version.current === request) setSessions(rows)
    } catch (e) {
      if (version.current === request) setError(e.message || '学習記録を読み込めませんでした。')
    } finally {
      if (version.current === request) setLoading(false)
    }
  }, [uid, today, temporary])

  useEffect(() => {
    load()
    return () => {
      version.current++
    }
  }, [load])

  useEffect(() => {
    const checkDate = () => {
      if (!busy.current) setToday(todayJapan())
    }
    const timer = setInterval(checkDate, 60000)
    window.addEventListener('focus', checkDate)
    document.addEventListener('visibilitychange', checkDate)
    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', checkDate)
      document.removeEventListener('visibilitychange', checkDate)
    }
  }, [])

  async function update(day, changes) {
    if (busy.current || loading || day !== today || day !== todayJapan()) {
      if (!busy.current) setToday(todayJapan())
      return false
    }
    busy.current = true
    setSaving(true)
    setError('')
    try {
      const next = sessions.map((s) => (s.study_date === day ? { ...s, ...changes } : s))
      if (uid === 'guest') {
        if (temporary) memory.current = next
        else saveGuestSessions(next)
      } else if (changes.programming && next.find((row) => row.study_date === day)?.localOnly) {
        if (!guestStorageAvailable()) throw new Error('ブラウザへの保存を許可してください。')
        localStorage.setItem(localPlanKey(uid, day), JSON.stringify(changes.programming))
      } else {
        const { error } = await supabase
          .from('daily_sessions')
          .update({ ...changes, updated_at: new Date().toISOString() })
          .eq('user_id', uid)
          .eq('study_date', day)
          .select('study_date')
          .single()
        if (error) throw error
      }
      setSessions(next)
      return true
    } catch (e) {
      setError('保存できませんでした。' + (e.message || 'もう一度お試しください。'))
      return false
    } finally {
      busy.current = false
      setSaving(false)
      setToday(todayJapan())
    }
  }
  return { sessions, loading, saving, today, error, load, update, temporary }
}
