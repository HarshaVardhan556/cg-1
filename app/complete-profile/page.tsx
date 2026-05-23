'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { auth, db } from '@/lib/firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'

export default function CompleteProfilePage() {
  const router = useRouter()
  const [company, setCompany] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [uid, setUid] = useState<string | null>(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace('/login')
        return
      }

      setUid(user.uid)
      const userDocRef = doc(db, 'users', user.uid)
      const userDocSnap = await getDoc(userDocRef)

      if (userDocSnap.exists()) {
        const existingCompany = userDocSnap.data().company
        if (typeof existingCompany === 'string' && existingCompany.trim().length > 0) {
          router.replace('/')
          return
        }
      }

      setLoading(false)
    })

    return () => unsubscribe()
  }, [router])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const normalizedCompany = company.trim()
    if (!normalizedCompany) {
      setError('Company name is required')
      return
    }

    if (!uid) {
      setError('You are not authenticated. Please sign in again.')
      return
    }

    setSaving(true)
    try {
      await setDoc(
        doc(db, 'users', uid),
        {
          company: normalizedCompany,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      )
      router.replace('/')
    } catch (err) {
      console.error('Complete profile error:', err)
      setError('Could not save your company. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#060E1A] text-white">
        <p className="text-sm text-white/70">Preparing your profile...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-[#060E1A]">
      <div
        className="w-full max-w-md rounded-2xl p-6 sm:p-8"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <h1 className="text-white text-2xl font-bold tracking-tight mb-2">Complete your profile</h1>
        <p className="text-sm text-white/60 mb-6">Add your company name to continue.</p>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-[0.16em] text-white/45 mb-2">Company</label>
            <input
              type="text"
              value={company}
              onChange={(e) => {
                setCompany(e.target.value)
                setError(null)
              }}
              placeholder="Acme Corp"
              autoComplete="organization"
              className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.14)',
                color: '#fff',
              }}
            />
          </div>

          {error ? <p className="text-sm text-red-400">{error}</p> : null}

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 rounded-xl font-bold text-sm tracking-[0.08em] uppercase transition-opacity disabled:opacity-60"
            style={{ background: '#AAFF00', color: '#060E1A' }}
          >
            {saving ? 'Saving...' : 'Continue'}
          </button>
        </form>
      </div>
    </main>
  )
}
