import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../store/cartStore'

function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  const { cart } = useCart()

  const user = JSON.parse(localStorage.getItem('user'))

  const count = cart.reduce((sum, item) => sum + item.qty, 0)

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    navigate('/')
  }

  const navLinks = [
    { path: '/', label: 'Главная' },
    { path: '/catalog', label: 'Каталог' },
    { path: '/constructor', label: 'Конструктор' },
    { path: '/checkout', label: 'Доставка' },
    { path: '/profile', label: 'Контакты' }
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07070b]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5">

        {/* LOGO */}
        <Link
          to="/"
          className="flex flex-col leading-none"
        >
          <span className="text-lg font-semibold tracking-wide">
            AB
          </span>
          <span className="text-[11px] uppercase tracking-[0.25em] text-white/60">
            Atelier Botanique
          </span>
        </Link>

        {/* NAVIGATION */}
        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative text-sm transition ${
                  isActive
                    ? 'text-white'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {item.label}

                {isActive && (
                  <span className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-[#e7c6b3]" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-5">

          {/* CART */}
          <Link
            to="/checkout"
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#111] text-lg transition hover:border-white/20"
          >
            🛒

            {count > 0 && (
              <span className="absolute -right-2 -top-2 min-w-[22px] rounded-full bg-[#e7c6b3] px-1 text-center text-xs font-medium text-black">
                {count}
              </span>
            )}
          </Link>

          {user ? (
            <>
              <Link
                to="/profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#111] text-lg transition hover:border-white/20"
              >
                👤
              </Link>

              <button
                onClick={handleLogout}
                className="rounded-xl border border-[#e7c6b3] px-5 py-2.5 text-sm text-[#e7c6b3] transition hover:bg-[#e7c6b3] hover:text-black"
              >
                Выйти
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm text-white/70 transition hover:text-white"
              >
                Войти
              </Link>

              <Link
                to="/register"
                className="rounded-xl bg-[#e7c6b3] px-6 py-3 text-sm font-medium text-black transition hover:scale-[1.03]"
              >
                Оформить заказ
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header