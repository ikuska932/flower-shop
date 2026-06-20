import { useState } from 'react'
import api from '../api/api'
import { useNavigate } from 'react-router-dom'


function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()

    try {
      const res = await api.post('/auth/register', {
        name,
        email,
        password,
      })

      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))

      navigate('/profile')
    } catch (err) {
      alert(err.response?.data?.message || 'Ошибка регистрации')
    }
  }

  return (
    <div className="flex justify-center mt-20">
      <form
        onSubmit={handleRegister}
        className="w-[400px] bg-white/5 p-6 rounded-xl"
      >
        <h2 className="text-2xl mb-6">Регистрация</h2>

        <input
          type="text"
          placeholder="Имя"
          className="w-full mb-3 p-3 rounded bg-black/30"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-3 rounded bg-black/30"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Пароль"
          className="w-full mb-4 p-3 rounded bg-black/30"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-[#e7c6b3] text-black py-3 rounded">
          Зарегистрироваться
        </button>
      </form>
    </div>
  )
}

export default RegisterPage