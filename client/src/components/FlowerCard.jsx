
import { useNavigate } from 'react-router-dom'
import { useCart } from '../store/cartStore'
import '@google/model-viewer'

function FlowerCard({ flower }) {
  const navigate = useNavigate()

  const {
    addToCart,
    addToFavorites,
    favorites,
  } = useCart()

  const goToConstructor = () => {
    navigate('/constructor', {
      state: { flower },
    })
  }

  const isFavorite = favorites.find(
    (item) => item.id === flower.id
  )

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111]">

      {/* 3D MODEL */}
      <div className="h-[280px] bg-[#0b0b10]">
        <model-viewer
          src={flower.model}
          alt={flower.name}
          auto-rotate
          camera-controls
          disable-zoom
          loading="eager"
          reveal="auto"
          shadow-intensity="1"
          exposure="1"
          camera-orbit="0deg 75deg 2.5m"
          style={{
            width: '100%',
            height: '280px',
            background: 'transparent',
          }}
        />
      </div>

      {/* INFO */}
      <div className="p-5">

        <h3 className="mb-2 text-lg font-semibold">
          {flower.name}
        </h3>

        <p className="mb-4 text-white/50">
          {flower.category}
        </p>

        <p className="mb-5 text-xl font-bold">
          {flower.price} ₽
        </p>

        <div className="flex gap-3">

          <button
            onClick={() => addToCart(flower)}
            className="flex-1 rounded-xl bg-[#e7c6b3] py-3 text-black transition hover:opacity-90"
          >
            В корзину
          </button>

          <button
            onClick={goToConstructor}
            className="flex-1 rounded-xl border border-white/10 py-3 transition hover:bg-white/5"
          >
            Конструктор
          </button>

          <button
            onClick={() => addToFavorites(flower)}
            className="text-2xl transition hover:scale-110"
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>

        </div>
      </div>
    </div>
  )
}

export default FlowerCard