import { useCart } from '../store/cartStore'
import { Link } from 'react-router-dom'

function CartSidebar() {
  const { cart, changeQty, removeFromCart, total } = useCart()

  return (
    <div className="fixed right-6 top-24 w-[300px] bg-[#111] p-4 rounded-xl border border-white/10">

      <h3 className="text-xl mb-4">Корзина</h3>

      {cart.length === 0 ? (
        <p className="text-white/50 text-sm">Корзина пуста</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="mb-4 border-b border-white/10 pb-3">

              <div className="flex justify-between text-sm">
                <span>{item.name}</span>
                <span>{item.price * item.qty} ₽</span>
              </div>

              <div className="flex items-center gap-2 mt-2 text-sm">

                <button
                  onClick={() => changeQty(item.id, -1)}
                  className="px-2 border border-white/20 rounded"
                >
                  -
                </button>

                <span>{item.qty}</span>

                <button
                  onClick={() => changeQty(item.id, 1)}
                  className="px-2 border border-white/20 rounded"
                >
                  +
                </button>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="ml-auto text-red-400 text-xs"
                >
                  удалить
                </button>

              </div>

            </div>
          ))}

          <div className="mt-4 font-semibold">
            Итого: {total} ₽
          </div>

          <Link
            to="/checkout"
            className="block mt-4 bg-[#e7c6b3] text-black text-center py-2 rounded hover:opacity-90 transition"
          >
            Оформить заказ
          </Link>
        </>
      )}
    </div>
  )
}

export default CartSidebar