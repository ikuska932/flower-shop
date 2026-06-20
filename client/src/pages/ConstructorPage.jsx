import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../store/cartStore'
import '@google/model-viewer'

function ConstructorPage() {
  const [bouquet, setBouquet] = useState({})
  const [activeCategory, setActiveCategory] = useState('Все')

  const location = useLocation()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const flowers = [
    {
      id: 1001,
      name: 'Авторский букет',
      price: 230,
      category: 'Пионы',
      model: '/models/bouquet.glb',
    },
    {
      id: 1002,
      name: 'Синяя коммелина',
      price: 300,
      category: 'Гортензии',
      model: '/models/cc0__asiatic_dayflower_commelina_communis.glb',
    },
    {
      id: 1003,
      name: 'Вероника полевая',
      price: 155,
      category: 'Розы',
      model: '/models/cc0__birds-eye_veronica_persica.glb',
    },
    {
      id: 1004,
      name: 'Китайская вика',
      price: 220,
      category: 'Пионы',
      model: '/models/cc0__chinese_milk_vetch_astragalus_sinicus.glb',
    },
    {
      id: 1005,
      name: 'Мята садовая',
      price: 130,
      category: 'Зелень',
      model: '/models/cc0__crested_latesummer_mint.glb',
    },
    {
      id: 1006,
      name: 'Белый подснежник',
      price: 170,
      category: 'Тюльпаны',
      model: '/models/cc0__galanthus_galanthus_nivalis.glb',
    },
    {
      id: 1007,
      name: 'Японский плющ',
      price: 190,
      category: 'Зелень',
      model: '/models/cc0__japanese_grand_ivy.glb',
    },
    {
      id: 1008,
      name: 'Горная вика',
      price: 110,
      category: 'Зелень',
      model: '/models/cc0__narrow-leaved_vetch_vicia_sativa.glb',
    },
    {
      id: 1009,
      name: 'Паучья лилия',
      price: 340,
      category: 'Розы',
      model: '/models/cc0__red_spider_lily_lycoris_radiata.glb',
    },
    {
      id: 1010,
      name: 'Азалия розовая',
      price: 280,
      category: 'Гортензии',
      model: '/models/cc0__satsuki_azalea_rhododendron_indicum.glb',
    },
    {
      id: 1011,
      name: 'Лилия тигровая',
      price: 260,
      category: 'Тюльпаны',
      model: '/models/cc0__tiger_lily.glb',
    },
    {
      id: 1012,
      name: 'Розовая композиция',
      price: 450,
      category: 'Пионы',
      model: '/models/pink_flowers_in_a_pot_agisoftnaturechallenge.glb',
    },
  ]

  const categories = [
    'Все',
    'Розы',
    'Пионы',
    'Тюльпаны',
    'Зелень',
    'Гортензии',
  ]

  const filteredFlowers =
    activeCategory === 'Все'
      ? flowers
      : flowers.filter(
          (flower) => flower.category === activeCategory
        )

  const addFlower = (flower) => {
    setBouquet((prev) => {
      const current = prev[flower.id]

      return {
        ...prev,
        [flower.id]: {
          ...flower,
          count: current ? current.count + 1 : 1,
        },
      }
    })
  }

  const removeFlower = (id) => {
    setBouquet((prev) => {
      const current = prev[id]

      if (!current) return prev

      if (current.count === 1) {
        const copy = { ...prev }
        delete copy[id]
        return copy
      }

      return {
        ...prev,
        [id]: {
          ...current,
          count: current.count - 1,
        },
      }
    })
  }

  const clearBouquet = () => {
    setBouquet({})
  }

  useEffect(() => {
    const selectedFlower = location.state?.flower

    if (selectedFlower) {
      addFlower(selectedFlower)
    }
  }, [location.state])

  const bouquetItems = useMemo(() => {
    return Object.values(bouquet)
  }, [bouquet])

  const totalPrice = bouquetItems.reduce(
    (sum, item) => sum + item.price * item.count,
    0
  )

  const totalCount = bouquetItems.reduce(
    (sum, item) => sum + item.count,
    0
  )

  const sendToCart = () => {
    bouquetItems.forEach((item) => {
      for (let i = 0; i < item.count; i++) {
        addToCart(item)
      }
    })

    navigate('/checkout')
  }

  const saveBouquetToFavorites = () => {
    if (bouquetItems.length === 0) {
      alert('Сначала соберите букет')
      return
    }

    const savedFavorites =
      JSON.parse(localStorage.getItem('favorites')) || []

    const bouquetFavorite = {
      id: Date.now(),
      name: `Букет (${totalCount} цветов)`,
      price: totalPrice,
      items: bouquetItems,
      isBouquet: true,
    }

    const updatedFavorites = [
      ...savedFavorites,
      bouquetFavorite,
    ]

    localStorage.setItem(
      'favorites',
      JSON.stringify(updatedFavorites)
    )

    alert('Букет сохранён в избранное ♡')
  }

  return (
    <div className="mt-10">
      {/* TITLE */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-semibold">
            Конструктор букета
          </h1>

          <p className="mt-2 text-white/60">
            Соберите композицию в реальном времени
          </p>
        </div>

        <button
          onClick={saveBouquetToFavorites}
          className="rounded-xl border border-white/10 px-6 py-3 transition hover:bg-white/5"
        >
          Сохранить букет ♡
        </button>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-[320px_1fr_320px] gap-6">
        {/* LEFT PANEL */}
        <div className="rounded-3xl border border-white/10 bg-[#111] p-5">
          <h2 className="mb-5 text-xl font-semibold">
            Каталог цветов
          </h2>

          <div className="mb-5 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-4 py-2 text-sm transition ${
                  activeCategory === category
                    ? 'bg-[#e7c6b3] text-black'
                    : 'border border-white/10 text-white/70 hover:bg-white/5'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {filteredFlowers.map((flower) => (
              <div
                key={flower.id}
                className="rounded-2xl border border-white/5 bg-black/30 p-3"
              >
                <div className="mb-3 h-[120px] overflow-hidden rounded-xl bg-black/20">
                  <model-viewer
                    src={flower.model}
                    alt={flower.name}
                    auto-rotate
                    camera-controls
                    disable-zoom
                    interaction-prompt="none"
                    style={{
                      width: '100%',
                      height: '100%',
                      background: 'transparent',
                    }}
                  />
                </div>

                <p className="text-sm font-medium">
                  {flower.name}
                </p>

                <p className="mt-1 text-sm text-white/50">
                  {flower.price} ₽
                </p>

                <button
                  onClick={() => addFlower(flower)}
                  className="mt-3 w-full rounded-xl bg-[#e7c6b3] py-2 text-black"
                >
                  +
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* CENTER + BANNER */}
        <div className="space-y-6">
          <div className="relative flex min-h-[650px] items-center justify-center rounded-3xl border border-white/10 bg-[#111] overflow-hidden">
            {bouquetItems.length === 0 ? (
              <model-viewer
                src="/models/bouquet.glb"
                alt="3D букет"
                camera-controls
                auto-rotate
                style={{
                  width: '100%',
                  height: '600px',
                  background: 'transparent',
                }}
              />
            ) : (
              bouquetItems
                .flatMap((item) =>
                  Array.from({
                    length: item.count,
                  }).map((_, index) => ({
                    ...item,
                    uniqueKey: `${item.id}-${index}`,
                  }))
                )
                .map((item, index, arr) => {
                  const total = arr.length
                  const angle =
                    (index /
                      Math.max(total - 1, 1)) *
                      Math.PI -
                    Math.PI / 2

                  const radius = 180
                  const x =
                    Math.cos(angle) * radius
                  const y =
                    Math.sin(angle) * 80 + 120

                  return (
                    <div
                      key={item.uniqueKey}
                      className="absolute"
                      style={{
                        width: '240px',
                        height: '240px',
                        left: `calc(50% + ${x}px)`,
                        top: `calc(50% + ${y}px)`,
                        transform:
                          'translate(-50%, -50%)',
                        zIndex: index + 1,
                      }}
                    >
                      <model-viewer
                        src={item.model}
                        alt={item.name}
                        auto-rotate
                        camera-controls
                        disable-zoom
                        interaction-prompt="none"
                        style={{
                          width: '100%',
                          height: '100%',
                          background:
                            'transparent',
                        }}
                      />
                    </div>
                  )
                })
            )}
          </div>

          <div
            className="rounded-3xl border border-white/10 p-6 overflow-hidden"
            style={{
              background: `
                linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.65)),
                url("/images/flower1.png") center/cover no-repeat
              `,
              minHeight: '220px',
            }}
          >
            <h3 className="mb-4 text-lg font-semibold text-white">
              Советы флориста
            </h3>

            <ul className="space-y-3 text-sm text-white/80">
              <li>• Сочетайте крупные и мелкие цветы</li>
              <li>• Добавляйте зелень для объёма</li>
              <li>• Используйте нечётное количество цветов</li>
            </ul>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-[320px] rounded-3xl border border-white/10 bg-[#111] p-6 self-start">
          <h2 className="mb-6 text-2xl font-semibold">
            Ваш букет ({totalCount})
          </h2>

          {bouquetItems.length === 0 ? (
            <>
              <p className="text-white/50">
                Букет пока пуст
              </p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="mb-6 flex items-center justify-between text-2xl font-semibold">
                  <span>Итого:</span>
                  <span>{totalPrice} ₽</span>
                </div>

                <button
                  onClick={sendToCart}
                  className="w-full rounded-2xl bg-[#e7c6b3] py-4 text-black font-medium"
                >
                  Оформить заказ →
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-4">
                {bouquetItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-black/30 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p>{item.name}</p>
                        <p className="text-sm text-white/50">
                          {item.count} шт.
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            removeFlower(item.id)
                          }
                        >
                          −
                        </button>

                        <button
                          onClick={() =>
                            addFlower(item)
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={clearBouquet}
                className="mt-5 text-sm text-white/50"
              >
                Сбросить
              </button>

              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="mb-6 flex items-center justify-between text-2xl font-semibold">
                  <span>Итого:</span>
                  <span>{totalPrice} ₽</span>
                </div>

                <button
                  onClick={sendToCart}
                  className="w-full rounded-2xl bg-[#e7c6b3] py-4 text-black font-medium"
                >
                  Оформить заказ →
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default ConstructorPage