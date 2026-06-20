import { useEffect, useMemo, useState } from 'react'
import { flowersData } from '../data/flowers'
import FlowerCard from '../components/FlowerCard'
import CartSidebar from '../components/CartSidebar'

const categories = ['Розы', 'Пионы', 'Тюльпаны', 'Гортензии', 'Зелень']

function CatalogPage() {
  const [flowers, setFlowers] = useState([])
  const [loading, setLoading] = useState(true)

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('')

  useEffect(() => {
    const fetchFlowers = async () => {
      try {
        setLoading(true)

        // Используем только локальные данные из flowers.js
        setFlowers(flowersData)

      } finally {
        setLoading(false)
      }
    }

    fetchFlowers()
  }, [])

  const filteredFlowers = useMemo(() => {
    let data = [...flowers]

    if (search.trim()) {
      data = data.filter((flower) =>
        flower.name.toLowerCase().includes(search.toLowerCase().trim())
      )
    }

    if (category) {
      data = data.filter((flower) => flower.category === category)
    }

    if (sort === 'cheap') {
      data.sort((a, b) => a.price - b.price)
    }

    if (sort === 'expensive') {
      data.sort((a, b) => b.price - a.price)
    }

    if (sort === 'name') {
      data.sort((a, b) => a.name.localeCompare(b.name, 'ru'))
    }

    return data
  }, [flowers, search, category, sort])

  const resetFilters = () => {
    setSearch('')
    setCategory('')
    setSort('')
  }

  return (
    <>
      <CartSidebar />

      <div className="mt-10 px-6 xl:px-10 2xl:px-14">
        <div className="grid grid-cols-[220px_1fr] gap-8 pr-[320px]">

          {/* ФИЛЬТР */}
          <aside className="sticky top-24 h-fit rounded-3xl border border-white/10 bg-[#111] p-5">
            <h3 className="mb-5 text-2xl font-semibold">
              Фильтры
            </h3>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск..."
              className="mb-5 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none"
            />

            <div className="mb-5 space-y-2">
              <button
                onClick={() => setCategory('')}
                className={`block w-full rounded-xl px-3 py-2 text-left ${
                  category === ''
                    ? 'bg-[#2a2220] text-[#f0cfbd]'
                    : 'hover:bg-white/5'
                }`}
              >
                Все
              </button>

              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`block w-full rounded-xl px-3 py-2 text-left ${
                    category === cat
                      ? 'bg-[#2a2220] text-[#f0cfbd]'
                      : 'hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="mb-4 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3"
            >
              <option value="">Без сортировки</option>
              <option value="cheap">Сначала дешёвые</option>
              <option value="expensive">Сначала дорогие</option>
              <option value="name">По названию</option>
            </select>

            <button
              onClick={resetFilters}
              className="w-full rounded-xl border border-white/10 py-3 transition hover:bg-white/5"
            >
              Сбросить
            </button>
          </aside>

          {/* КАТАЛОГ */}
          <section>
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="mb-2 text-4xl font-semibold">
                  Каталог цветов
                </h1>

                <p className="text-white/50">
                  Свежие цветы
                </p>
              </div>

              <div className="rounded-full border border-white/10 px-4 py-2">
                {filteredFlowers.length}
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 gap-6 lg:grid-cols-3 2xl:grid-cols-4">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="h-[240px] animate-pulse rounded-2xl bg-[#111]"
                  />
                ))}
              </div>
            ) : filteredFlowers.length > 0 ? (
              <div className="grid grid-cols-2 gap-6 lg:grid-cols-3 2xl:grid-cols-4">
                {filteredFlowers.map((flower) => (
                  <FlowerCard
                    key={flower.id}
                    flower={flower}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 p-10 text-center">
                Ничего не найдено
              </div>
            )}
          </section>

        </div>
      </div>
    </>
  )
}

export default CatalogPage