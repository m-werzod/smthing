import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()

  useEffect(() => {
    const cur = JSON.parse(localStorage.getItem('currentUser') || 'null')
    if (!cur) {
      navigate('/')
      return
    }

    const t = setTimeout(() => {
      window.location.href = 'https://www.youtube.com'
    }, 700)

    return () => clearTimeout(t)
  }, [navigate])

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null')

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow p-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Welcome{currentUser ? `, ${currentUser.name}` : ''}!</h1>
        <p className="text-gray-700">You're being redirected to YouTube...</p>
        <p className="mt-4 text-sm text-gray-500">If the redirect doesn't happen, <a href="https://www.youtube.com" className="text-blue-600 underline">click here</a>.</p>
      </div>
    </div>
  )
}