import { useState } from 'react'
import { useCart } from '../store/cartStore'
import api from '../api/api'
import { useNavigate } from 'react-router-dom'

function CheckoutPage() {
  const { cart, total, clearCart } = useCart()
  const navigate = useNavigate()

  const user = JSON.parse(localStorage.getItem('user'))

  const [form, setForm] = useState({
    customer_name: user?.name || '',
    phone: '',
    address: '',
    delivery_date: '',
    comment: '',
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (cart.length === 0) {
      return alert('Корзина пуста')
    }

    if (!form.customer_name || !form.phone || !form.address) {
      return alert('Заполните обязательные поля')
    }

    const newOrder = {
      id: Date.now(),
      user_id: user?.id || 1,
      customer_name: form.customer_name,
      phone: form.phone,
      address: form.address,
      delivery_date: form.delivery_date,
      comment: form.comment,
      items: cart,
      total,
      created_at: new Date().toISOString(),
      status: 'Новый',
    }

    try {
      /* если backend работает */
      await api.post('/orders', newOrder)
    } catch {
      /* fallback через localStorage */
      const savedOrders =
        JSON.parse(localStorage.getItem('orders')) || []

      localStorage.setItem(
        'orders',
        JSON.stringify([newOrder, ...savedOrders])
      )
    }

    clearCart()

    alert('Заказ успешно оформлен 🎉')

    navigate('/profile')
  }

  return (
    <section className="mt-12">
      <div className="mx-auto max-w-[1400px]">

        <div className="mb-10">
          <h1 className="text-4xl font-semibold">
            Оформление заказа
          </h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-8 xl:grid-cols-[2fr_1fr]">

            {/* LEFT */}
            <div className="rounded-[28px] border border-white/10 bg-[#111] p-8">

              <h2 className="mb-8 text-2xl font-medium">
                Контактные данные
              </h2>

              <div className="space-y-6">

                <div className="grid gap-6 md:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm text-white/60">
                      Имя *
                    </label>

                    <input
                      name="customer_name"
                      type="text"
                      value={form.customer_name}
                      onChange={handleChange}
                      placeholder="Введите ваше имя"
                      className="w-full rounded-xl border border-white/10 bg-[#0b0b10] px-5 py-4 outline-none transition focus:border-[#e7c6b3]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-white/60">
                      Телефон *
                    </label>

                    <input
                      name="phone"
                      type="text"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+7 (___) ___-__-__"
                      className="w-full rounded-xl border border-white/10 bg-[#0b0b10] px-5 py-4 outline-none transition focus:border-[#e7c6b3]"
                    />
                  </div>

                </div>

                <div>
                  <label className="mb-2 block text-sm text-white/60">
                    Адрес доставки *
                  </label>

                  <input
                    name="address"
                    type="text"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Укажите адрес доставки"
                    className="w-full rounded-xl border border-white/10 bg-[#0b0b10] px-5 py-4 outline-none transition focus:border-[#e7c6b3]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-white/60">
                    Дата доставки
                  </label>

                  <input
                    name="delivery_date"
                    type="date"
                    value={form.delivery_date}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-[#0b0b10] px-5 py-4 outline-none transition focus:border-[#e7c6b3]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-white/60">
                    Комментарий
                  </label>

                  <textarea
                    name="comment"
                    rows="4"
                    value={form.comment}
                    onChange={handleChange}
                    placeholder="Пожелания к заказу"
                    className="w-full rounded-xl border border-white/10 bg-[#0b0b10] px-5 py-4 outline-none transition focus:border-[#e7c6b3]"
                  />
                </div>

                <button
                  type="submit"
                  className="rounded-xl bg-[#e7c6b3] px-10 py-4 text-black transition hover:scale-[1.03]"
                >
                  Подтвердить заказ
                </button>

              </div>
            </div>

            {/* RIGHT */}
            <div className="rounded-[28px] border border-white/10 bg-[#111] p-8">

              <h2 className="mb-8 text-2xl font-medium">
                Ваш заказ
              </h2>

              {cart.length === 0 ? (
                <p className="text-white/50">
                  Корзина пуста
                </p>
              ) : (
                <>
                  <div className="space-y-4">

                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-xl bg-black/20 p-4"
                      >
                        <div>
                          <p className="font-medium">
                            {item.name}
                          </p>

                          <p className="text-sm text-white/50">
                            {item.qty} шт.
                          </p>
                        </div>

                        <p className="font-semibold">
                          {item.price * item.qty} ₽
                        </p>
                      </div>
                    ))}

                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">

                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-white/60">
                        Итого
                      </span>

                      <span className="text-2xl font-semibold">
                        {total} ₽
                      </span>
                    </div>

                    <div className="text-sm text-white/50">
                      Доставка ежедневно с 9:00 до 21:00
                    </div>

                  </div>
                </>
              )}

            </div>

          </div>
        </form>

      </div>
    </section>
  )
}

export default CheckoutPage