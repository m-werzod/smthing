import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    surname: '',
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  function validate() {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.surname.trim()) newErrors.surname = 'Surname is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!validateEmail(form.email)) newErrors.email = 'Email is invalid'
    if (!form.password) newErrors.password = 'Password is required'
    else if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    return newErrors
  }

  function handleSubmit(e) {
    e.preventDefault()
    const v = validate()
    if (Object.keys(v).length) {
      setErrors(v)
      return
    }

    // check registered users in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const matched = users.find(u => u.email.toLowerCase() === form.email.toLowerCase() && u.password === form.password)

    if (!matched) {
      setErrors({ form: 'No account found with this email and password. Please register.' })
      return
    }

    localStorage.setItem('currentUser', JSON.stringify(matched))
    navigate('/dashboard')
  }

  return (
    <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="bg-white p-8 rounded-lg shadow">
          <h2 className="mt-2 text-center text-2xl font-bold text-gray-900">Log in</h2>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
            {errors.form && <div className="text-sm text-red-600">{errors.form}</div>}

            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className={`mt-1 block w-full rounded-md shadow-sm border-gray-300 focus:ring-blue-500 focus:border-blue-500 ${errors.name ? 'border-red-500' : ''}`}
                placeholder="John"
              />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Surname</label>
              <input
                name="surname"
                value={form.surname}
                onChange={handleChange}
                className={`mt-1 block w-full rounded-md shadow-sm border-gray-300 focus:ring-blue-500 focus:border-blue-500 ${errors.surname ? 'border-red-500' : ''}`}
                placeholder="Doe"
              />
              {errors.surname && <p className="mt-1 text-xs text-red-600">{errors.surname}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                className={`mt-1 block w-full rounded-md shadow-sm border-gray-300 focus:ring-blue-500 focus:border-blue-500 ${errors.email ? 'border-red-500' : ''}`}
                placeholder="you@example.com"
                type="email"
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                className={`mt-1 block w-full rounded-md shadow-sm border-gray-300 focus:ring-blue-500 focus:border-blue-500 ${errors.password ? 'border-red-500' : ''}`}
                placeholder="Enter your password"
                type="password"
              />
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
              >
                Log In
              </button>
            </div>
          </form>
        </div>

        <div className="bg-blue-600 text-white rounded-md p-4 flex items-center justify-between">
          <div>
            <p className="font-semibold">Don't have an account?</p>
            <p className="text-sm">Create one to get started</p>
          </div>
          <Link to="/register" className="bg-white text-blue-700 px-4 py-2 rounded-md font-semibold hover:opacity-90">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  )
}