import { useEffect, useState } from 'react'
import api from '../api/api'
import { useNavigate } from 'react-router-dom'

function ProfilePage() {
  const user = JSON.parse(localStorage.getItem('user'))
  const [orders, setOrders] = useState([])
  const [activeTab, setActiveTab] = useState('profile')
  const favorites = JSON.parse(localStorage.getItem('favorites')) || []
  const navigate = useNavigate()
  const [savedAddress, setSavedAddress] = useState(
  localStorage.getItem('savedAddress') || ''
)

const [savedAddressComment, setSavedAddressComment] = useState(
  localStorage.getItem('savedAddressComment') || ''
)

  useEffect(() => {
  if (!user) return

  api.get(`/orders/${user.id}`)
    .then((res) => {
      if (res.data && res.data.length > 0) {
        setOrders(res.data)
      } else {
        const savedOrders =
          JSON.parse(localStorage.getItem('orders')) || []

        setOrders(savedOrders)
      }
    })
    .catch(() => {
      const savedOrders =
        JSON.parse(localStorage.getItem('orders')) || []

      setOrders(savedOrders)
    })
}, [])

  return (
    <div className="mt-10 px-6">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[260px_1fr] gap-8">

        {/* LEFT SIDEBAR */}
        <div className="space-y-6">

          {/* MENU */}
          <div className="rounded-2xl border border-white/10 bg-[#111] p-5">
            <h2 className="mb-5 text-2xl font-semibold text-white">
              Профиль
            </h2>

            <div className="space-y-3 text-sm">

              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full rounded-xl px-4 py-3 text-left transition ${
                  activeTab === 'profile'
                    ? 'bg-white/10 text-white'
                    : 'text-white/70 hover:bg-white/5'
                }`}
              >
                Личная информация
              </button>

              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full rounded-xl px-4 py-3 text-left transition ${
                  activeTab === 'orders'
                    ? 'bg-white/10 text-white'
                    : 'text-white/70 hover:bg-white/5'
                }`}
              >
                Мои заказы
              </button>

              <button
                onClick={() => setActiveTab('favorites')}
                className={`w-full rounded-xl px-4 py-3 text-left transition ${
                  activeTab === 'favorites'
                    ? 'bg-white/10 text-white'
                    : 'text-white/70 hover:bg-white/5'
                }`}
              >
                Избранное
              </button>

              <button
                onClick={() => setActiveTab('address')}
                className={`w-full rounded-xl px-4 py-3 text-left transition ${
                  activeTab === 'address'
                    ? 'bg-white/10 text-white'
                    : 'text-white/70 hover:bg-white/5'
                }`}
              >
                Адреса доставки
              </button>

              <button
                onClick={() => setActiveTab('payment')}
                className={`w-full rounded-xl px-4 py-3 text-left transition ${
                  activeTab === 'payment'
                    ? 'bg-white/10 text-white'
                    : 'text-white/70 hover:bg-white/5'
                }`}
              >
                Способы оплаты
              </button>

              <button
                onClick={() => setActiveTab('notifications')}
                className={`w-full rounded-xl px-4 py-3 text-left transition ${
                  activeTab === 'notifications'
                    ? 'bg-white/10 text-white'
                    : 'text-white/70 hover:bg-white/5'
                }`}
              >
                Уведомления
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full rounded-xl px-4 py-3 text-left transition ${
                  activeTab === 'settings'
                    ? 'bg-white/10 text-white'
                    : 'text-white/70 hover:bg-white/5'
                }`}
              >
                Настройки
              </button>

            </div>
          </div>

                

          {/* BEAUTY CARD */}
          <div
            className="overflow-hidden rounded-2xl border border-[#d7b8aa]/20 p-5"
            style={{
              background: `
                linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.55)),
                url("/images/flower1.png") center/cover no-repeat
              `,
              minHeight: '220px',
            }}
          >
            <p className="text-lg font-semibold text-white">
              Дарите близким красоту
            </p>

            <p className="mt-2 text-sm text-white/70">
              Подарочные карты Atelier Botanique
            </p>

            <button
  onClick={() => navigate('/constructor')}
  className="mt-8 w-full rounded-xl bg-[#e7c6b3] py-3 text-sm font-medium text-black transition hover:scale-[1.02]"
>
  Подробнее
</button>
          </div>

        </div>

              {activeTab === 'address' && (
  <div className="rounded-2xl border border-white/10 bg-[#111] p-6">

    <h2 className="mb-6 text-xl font-semibold">
      Адреса доставки
    </h2>

    <div className="space-y-5">

      <div>
        <label className="mb-2 block text-sm text-white/60">
          Основной адрес доставки
        </label>

        <input
          type="text"
          value={savedAddress}
          onChange={(e) => setSavedAddress(e.target.value)}
          placeholder="Введите адрес доставки"
          className="w-full rounded-xl border border-white/10 bg-[#0b0b10] px-5 py-4 outline-none transition focus:border-[#e7c6b3]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-white/60">
          Дополнительная информация
        </label>

        <textarea
          rows="4"
          value={savedAddressComment}
          onChange={(e) => setSavedAddressComment(e.target.value)}
          placeholder="Подъезд, этаж, домофон..."
          className="w-full rounded-xl border border-white/10 bg-[#0b0b10] px-5 py-4 outline-none transition focus:border-[#e7c6b3]"
        />
      </div>

      <button
        onClick={() => {
          localStorage.setItem('savedAddress', savedAddress)
          localStorage.setItem('savedAddressComment', savedAddressComment)
          alert('Адрес успешно сохранён 🎉')
        }}
        className="rounded-xl bg-[#e7c6b3] px-8 py-3 text-black transition hover:scale-[1.02]"
      >
        Сохранить адрес
      </button>

    </div>
  </div>
)}

    {activeTab === 'payment' && (
  <div className="rounded-2xl border border-white/10 bg-[#111] p-6">

    <h2 className="mb-6 text-xl font-semibold">
      Способы оплаты
    </h2>

    <div className="space-y-4">

      <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-white/10 bg-black/20 p-4">
        <input
          type="radio"
          name="payment"
          defaultChecked={
            localStorage.getItem('paymentMethod') === 'card'
          }
          onChange={() =>
            localStorage.setItem('paymentMethod', 'card')
          }
        />

        <div>
          <p className="font-medium">
            Банковская карта
          </p>

          <p className="text-sm text-white/50">
            Оплата онлайн Visa / MasterCard
          </p>
        </div>
      </label>

      <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-white/10 bg-black/20 p-4">
        <input
          type="radio"
          name="payment"
          defaultChecked={
            localStorage.getItem('paymentMethod') === 'cash'
          }
          onChange={() =>
            localStorage.setItem('paymentMethod', 'cash')
          }
        />

        <div>
          <p className="font-medium">
            Наличными при получении
          </p>

          <p className="text-sm text-white/50">
            Оплата курьеру при доставке
          </p>
        </div>
      </label>

      <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-white/10 bg-black/20 p-4">
        <input
          type="radio"
          name="payment"
          defaultChecked={
            localStorage.getItem('paymentMethod') === 'sbp'
          }
          onChange={() =>
            localStorage.setItem('paymentMethod', 'sbp')
          }
        />

        <div>
          <p className="font-medium">
            СБП
          </p>

          <p className="text-sm text-white/50">
            Быстрая оплата по QR-коду
          </p>
        </div>
      </label>

      <button
        onClick={() =>
          alert('Способ оплаты сохранён 🎉')
        }
        className="mt-4 rounded-xl bg-[#e7c6b3] px-8 py-3 text-black transition hover:scale-[1.02]"
      >
        Сохранить способ оплаты
      </button>

    </div>
  </div>
)}

  {activeTab === 'favorites' && (
  <div className="rounded-2xl border border-white/10 bg-[#111] p-6">
    <h2 className="text-xl font-semibold mb-4">
      Избранные букеты
    </h2>

    {favorites.length === 0 ? (
      <p className="text-white/60">
        У вас пока нет избранных товаров
      </p>
    ) : (
      <div className="grid grid-cols-2 gap-4">
        {favorites.map((item) => (
          <div
            key={item.id}
            className="rounded-xl bg-black/30 p-4"
          >
            <p className="font-medium">
              {item.name}
            </p>

            <p className="text-sm text-white/60">
              {item.price} ₽
            </p>
          </div>
        ))}
      </div>
    )}
  </div>
)}

{activeTab === 'notifications' && (
  <div className="rounded-2xl border border-white/10 bg-[#111] p-6">

    <h2 className="mb-6 text-xl font-semibold">
      Уведомления
    </h2>

    <div className="space-y-5">

      <label className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 p-4">
        <div>
          <p className="font-medium">
            Email-уведомления
          </p>
          <p className="text-sm text-white/50">
            Получать уведомления о заказах на почту
          </p>
        </div>

        <input
          type="checkbox"
          defaultChecked={
            localStorage.getItem('emailNotifications') === 'true'
          }
          onChange={(e) =>
            localStorage.setItem(
              'emailNotifications',
              e.target.checked
            )
          }
        />
      </label>

      <label className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 p-4">
        <div>
          <p className="font-medium">
            SMS-уведомления
          </p>
          <p className="text-sm text-white/50">
            Получать SMS о статусе доставки
          </p>
        </div>

        <input
          type="checkbox"
          defaultChecked={
            localStorage.getItem('smsNotifications') === 'true'
          }
          onChange={(e) =>
            localStorage.setItem(
              'smsNotifications',
              e.target.checked
            )
          }
        />
      </label>

      <label className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 p-4">
        <div>
          <p className="font-medium">
            Акции и предложения
          </p>
          <p className="text-sm text-white/50">
            Получать специальные предложения и скидки
          </p>
        </div>

        <input
          type="checkbox"
          defaultChecked={
            localStorage.getItem('promoNotifications') === 'true'
          }
          onChange={(e) =>
            localStorage.setItem(
              'promoNotifications',
              e.target.checked
            )
          }
        />
      </label>

      <button
        onClick={() =>
          alert('Настройки уведомлений сохранены 🎉')
        }
        className="rounded-xl bg-[#e7c6b3] px-8 py-3 text-black transition hover:scale-[1.02]"
      >
        Сохранить настройки
      </button>

    </div>
  </div>
)}

    {activeTab === 'settings' && (
  <div className="rounded-2xl border border-white/10 bg-[#111] p-6">

    <h2 className="mb-6 text-xl font-semibold">
      Настройки аккаунта
    </h2>

    <div className="space-y-5">

      <div>
        <label className="mb-2 block text-sm text-white/60">
          Новое имя
        </label>

        <input
          type="text"
          placeholder="Введите новое имя"
          defaultValue={user?.name || ''}
          id="newName"
          className="w-full rounded-xl border border-white/10 bg-[#0b0b10] px-5 py-4 outline-none transition focus:border-[#e7c6b3]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-white/60">
          Новый email
        </label>

        <input
          type="email"
          placeholder="Введите новый email"
          defaultValue={user?.email || ''}
          id="newEmail"
          className="w-full rounded-xl border border-white/10 bg-[#0b0b10] px-5 py-4 outline-none transition focus:border-[#e7c6b3]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-white/60">
          Новый пароль
        </label>

        <input
          type="password"
          placeholder="Введите новый пароль"
          id="newPassword"
          className="w-full rounded-xl border border-white/10 bg-[#0b0b10] px-5 py-4 outline-none transition focus:border-[#e7c6b3]"
        />
      </div>

      <button
        onClick={() => {
          const updatedUser = {
            ...user,
            name: document.getElementById('newName').value,
            email: document.getElementById('newEmail').value,
          }

          localStorage.setItem(
            'user',
            JSON.stringify(updatedUser)
          )

          alert('Данные успешно обновлены 🎉')
          window.location.reload()
        }}
        className="rounded-xl bg-[#e7c6b3] px-8 py-3 text-black transition hover:scale-[1.02]"
      >
        Сохранить изменения
      </button>

    </div>
  </div>
)}

  {activeTab === 'orders' && (
  <div className="rounded-2xl border border-white/10 bg-[#111] p-6">

    <h2 className="mb-6 text-xl font-semibold">
      История заказов
    </h2>

    {orders.length === 0 ? (
      <p className="text-white/60">
        У вас пока нет оформленных заказов
      </p>
    ) : (
      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="rounded-xl border border-white/10 bg-black/20 p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="font-medium">
                Заказ #{order.id}
              </p>

              <p className="font-semibold text-[#e7c6b3]">
                {order.total} ₽
              </p>
            </div>

            <p className="mb-2 text-sm text-white/60">
              {new Date(order.created_at).toLocaleDateString()}
            </p>

            <p className="text-sm text-white/70">
              Адрес: {order.address || 'Не указан'}
            </p>

            <p className="mt-2 text-sm text-white/50">
              Товаров: {order.items?.length || 0}
            </p>
          </div>
        ))}
      </div>
    )}

  </div>
)}

        {/* RIGHT CONTENT */}
        <div className="space-y-6">

          {/* TITLE */}
          <div>
            {activeTab === 'profile' && (
              <>
                <h1 className="text-4xl font-semibold text-white">
                  Профиль
                </h1>
                <p className="mt-2 text-white/60">
                  Управляйте своими данными и заказами
                </p>
              </>
            )}

            {activeTab === 'orders' && (
              <>
                <h1 className="text-4xl font-semibold text-white">
                  Мои заказы
                </h1>
                <p className="mt-2 text-white/60">
                  История ваших оформленных заказов
                </p>
              </>
            )}

            {activeTab === 'favorites' && (
              <>
                <h1 className="text-4xl font-semibold text-white">
                  Избранное
                </h1>
                <p className="mt-2 text-white/60">
                  Ваши сохранённые букеты
                </p>
              </>
            )}

            {activeTab === 'address' && (
              <>
                <h1 className="text-4xl font-semibold text-white">
                  Адреса доставки
                </h1>
                <p className="mt-2 text-white/60">
                  Управление адресами доставки
                </p>
              </>
            )}

            {activeTab === 'payment' && (
              <>
                <h1 className="text-4xl font-semibold text-white">
                  Способы оплаты
                </h1>
                <p className="mt-2 text-white/60">
                  Ваши способы оплаты
                </p>
              </>
            )}

            {activeTab === 'notifications' && (
              <>
                <h1 className="text-4xl font-semibold text-white">
                  Уведомления
                </h1>
                <p className="mt-2 text-white/60">
                  Управление уведомлениями
                </p>
              </>
            )}

            {activeTab === 'settings' && (
              <>
                <h1 className="text-4xl font-semibold text-white">
                  Настройки
                </h1>
                <p className="mt-2 text-white/60">
                  Персональные настройки аккаунта
                </p>
              </>
            )}
          </div>

          {/* USER INFO */}
          <div className="rounded-2xl border border-white/10 bg-[#111] p-6">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                Личная информация
              </h2>

              <button
  onClick={() => setActiveTab('settings')}
  className="text-sm text-[#e7c6b3]"
>
  Редактировать
</button>
            </div>

            {user && (
              <div className="flex items-center gap-4">

                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-xl">
                  👤
                </div>

                <div>
                  <p className="font-medium">
                    {user.name}
                  </p>

                  <p className="text-sm text-white/60">
                    {user.email}
                  </p>

                  <p className="text-sm text-white/60">
                    +7 (900) 123-45-67
                  </p>
                </div>

              </div>
            )}
          </div>

          {/* LAST ORDERS */}
          <div className="rounded-2xl border border-white/10 bg-[#111] p-6">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                Последние заказы
              </h2>

              <button
  onClick={() => setActiveTab('orders')}
  className="text-sm text-[#e7c6b3]"
>
  Смотреть все
</button>
            </div>

            {orders.length === 0 ? (
              <p className="text-white/50">
                У вас пока нет заказов
              </p>
            ) : (
              <div className="space-y-4">
                {orders.slice(0, 3).map((order) => (
                  <div
                    key={order.id}
                    className="rounded-xl bg-black/30 p-4"
                  >
                    <div className="mb-2 flex justify-between">
                      <span>
                        Заказ #{order.id}
                      </span>

                      <span className="font-medium">
                        {order.total} ₽
                      </span>
                    </div>

                    <div className="text-sm text-white/50">
                      {new Date(order.created_at).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* QUICK ACTIONS */}
<div className="rounded-2xl border border-white/10 bg-[#111] p-6">

  <h2 className="mb-5 text-lg font-semibold">
    Быстрые действия
  </h2>

  <div className="grid grid-cols-2 gap-4">

    <button
      onClick={() => setActiveTab('orders')}
      className="rounded-xl bg-black/30 px-5 py-4 text-left transition hover:bg-black/40"
    >
      Мои заказы
    </button>

    <button
      onClick={() => setActiveTab('favorites')}
      className="rounded-xl bg-black/30 px-5 py-4 text-left transition hover:bg-black/40"
    >
      Избранное
    </button>

    <button
      onClick={() => setActiveTab('address')}
      className="rounded-xl bg-black/30 px-5 py-4 text-left transition hover:bg-black/40"
    >
      Адрес доставки
    </button>

    <button
      onClick={() => setActiveTab('payment')}
      className="rounded-xl bg-black/30 px-5 py-4 text-left transition hover:bg-black/40"
    >
      Способы оплаты
    </button>

  </div>

</div>

        </div>
      </div>
    </div>
  )
}

export default ProfilePage

