import { Link } from 'react-router-dom'
import { useRef, useEffect, useState } from 'react'
import '@google/model-viewer'

function HomePage() {
  const scrollRef = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14
      const y = (e.clientY / window.innerHeight - 0.5) * 14
      setOffset({ x, y })
    }

    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  const scroll = (dir) => {
    if (!scrollRef.current) return

    scrollRef.current.scrollBy({
      left: dir === 'left' ? -350 : 350,
      behavior: 'smooth',
    })
  }

  return (
    <div className="mt-10 space-y-24">

       {/* ДЕКОРАТИВНЫЕ БЛИКИ ПО УГЛАМ */}
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute left-[-120px] top-[-120px] h-[360px] w-[360px] rounded-full bg-[#e7c6b3]/20 blur-[140px]" />
      <div className="absolute right-[-140px] top-[120px] h-[320px] w-[320px] rounded-full bg-pink-300/10 blur-[130px]" />
      <div className="absolute bottom-[-120px] left-[-100px] h-[340px] w-[340px] rounded-full bg-[#d7b8aa]/15 blur-[140px]" />
      <div className="absolute bottom-[-150px] right-[-120px] h-[420px] w-[420px] rounded-full bg-white/10 blur-[160px]" />
    </div>

     <section className="relative">
  <div className="mx-auto max-w-[1400px]">

    <div className="group relative overflow-hidden rounded-[32px] border border-white/10 min-h-[620px]">

      {/* Фоновая картинка */}
      <img
        src="/images/flower1.png"
        alt="Hero Flower"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
      />

      {/* Затемнение */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Контент */}
      <div className="relative z-10 flex min-h-[620px] items-center px-16">

        <div className="max-w-[560px]">

          <p className="mb-5 text-sm uppercase tracking-[0.25em] text-[#d7b8aa] font-medium">
            Atelier Botanique
          </p>

          <h1 className="mb-8 text-6xl font-semibold leading-[1.05] text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.10)]">
            Искусство <br />
            создавать <br />
            букеты
          </h1>

          <p className="mb-10 text-lg leading-8 text-white/90">
            Соберите свой идеальный букет в 3D —
            от выбора цветов до финальной композиции
          </p>

          <div className="flex gap-4">
            <Link
              to="/constructor"
              className="rounded-xl bg-[#e7c6b3] px-8 py-4 text-black font-medium transition hover:scale-[1.04]"
            >
              Создать букет
            </Link>

            <Link
              to="/catalog"
              className="rounded-xl border border-white/20 px-8 py-4 text-white font-medium transition hover:bg-white/10"
            >
              Смотреть каталог
            </Link>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>
          
      {/* ПРЕИМУЩЕСТВА */}
<section>
  <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">

    {[
      '🌸 Собрано флористом вручную',
      '⏱ Свежесть 24 часа',
      '📷 Фото соответствует реальному букету',
      '💐 Более 5000 довольных клиентов'
    ].map((item, i) => (
      <div
        key={i}
        className="
          group
          relative
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-[#111]
          px-6
          py-5
          text-sm
          transition-all
          duration-500

          hover:-translate-y-1
          hover:border-[#7c3aed]
          hover:bg-[#15131d]
          hover:shadow-[0_0_35px_rgba(124,58,237,0.35)]

          before:absolute
          before:inset-0
          before:rounded-2xl
          before:bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.18),transparent_70%)]
          before:opacity-0
          before:transition
          before:duration-500
          hover:before:opacity-100
        "
      >
        <p className="relative z-10 transition duration-500 group-hover:text-[#e7c6b3] group-hover:drop-shadow-[0_0_8px_rgba(231,198,179,0.35)]">
          {item}
        </p>
      </div>
    ))}

  </div>
</section>

      {/* ЭСТЕТИКА */}
<section>
  <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 xl:grid-cols-2">

    {/* IMAGE */}
    <div className="overflow-hidden rounded-[28px] border border-white/10">
      <img
        src="/images/flower2.png"
        alt="Пион"
        className="h-[520px] w-full object-cover transition duration-700 hover:scale-[1.05]"
      />
    </div>

    {/* CONTENT */}
    <div className="flex flex-col justify-center">

      <h2 className="mb-6 text-4xl font-semibold leading-tight text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.08)]">
        Эстетика <br />
        в деталях
      </h2>

      <p className="mb-8 max-w-[520px] text-lg leading-8 text-white/80">
        Каждый букет — это не просто цветы,
        а композиция эмоций, характера и настроения.
        Мы создаём авторские решения,
        которые отражают стиль и повод.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">

        <div
          className="
            group
            relative
            overflow-hidden
            rounded-2xl
            border
            border-white/10
            bg-[#111]
            px-6
            py-5
            transition-all
            duration-500

            hover:-translate-y-1
            hover:border-[#7c3aed]
            hover:bg-[#15131d]
            hover:shadow-[0_0_35px_rgba(124,58,237,0.35)]

            before:absolute
            before:inset-0
            before:rounded-2xl
            before:bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.18),transparent_70%)]
            before:opacity-0
            before:transition
            before:duration-500
            hover:before:opacity-100
          "
        >
          <h3 className="relative z-10 mb-2 font-semibold text-white transition duration-500 group-hover:text-[#e7c6b3]">
            🌸 Цветочные решения
          </h3>

          <p className="relative z-10 text-sm leading-7 text-white/60 transition duration-500 group-hover:text-white/80">
            Индивидуальный подбор под событие
            и настроение
          </p>
        </div>

        <div
          className="
            group
            relative
            overflow-hidden
            rounded-2xl
            border
            border-white/10
            bg-[#111]
            px-6
            py-5
            transition-all
            duration-500

            hover:-translate-y-1
            hover:border-[#7c3aed]
            hover:bg-[#15131d]
            hover:shadow-[0_0_35px_rgba(124,58,237,0.35)]

            before:absolute
            before:inset-0
            before:rounded-2xl
            before:bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.18),transparent_70%)]
            before:opacity-0
            before:transition
            before:duration-500
            hover:before:opacity-100
          "
        >
          <h3 className="relative z-10 mb-2 font-semibold text-white transition duration-500 group-hover:text-[#e7c6b3]">
            💐 Сезонные цветы
          </h3>

          <p className="relative z-10 text-sm leading-7 text-white/60 transition duration-500 group-hover:text-white/80">
            Только свежие поставки
            и актуальные коллекции
          </p>
        </div>

        <div
          className="
            group
            relative
            overflow-hidden
            rounded-2xl
            border
            border-white/10
            bg-[#111]
            px-6
            py-5
            transition-all
            duration-500

            hover:-translate-y-1
            hover:border-[#7c3aed]
            hover:bg-[#15131d]
            hover:shadow-[0_0_35px_rgba(124,58,237,0.35)]

            before:absolute
            before:inset-0
            before:rounded-2xl
            before:bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.18),transparent_70%)]
            before:opacity-0
            before:transition
            before:duration-500
            hover:before:opacity-100
          "
        >
          <h3 className="relative z-10 mb-2 font-semibold text-white transition duration-500 group-hover:text-[#e7c6b3]">
            ✨ Настроение
          </h3>

          <p className="relative z-10 text-sm leading-7 text-white/60 transition duration-500 group-hover:text-white/80">
            Букеты создаются
            под конкретную эмоцию
          </p>
        </div>

        <div
          className="
            group
            relative
            overflow-hidden
            rounded-2xl
            border
            border-white/10
            bg-[#111]
            px-6
            py-5
            transition-all
            duration-500

            hover:-translate-y-1
            hover:border-[#7c3aed]
            hover:bg-[#15131d]
            hover:shadow-[0_0_35px_rgba(124,58,237,0.35)]

            before:absolute
            before:inset-0
            before:rounded-2xl
            before:bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.18),transparent_70%)]
            before:opacity-0
            before:transition
            before:duration-500
            hover:before:opacity-100
          "
        >
          <h3 className="relative z-10 mb-2 font-semibold text-white transition duration-500 group-hover:text-[#e7c6b3]">
            👑 Индивидуальный подход
          </h3>

          <p className="relative z-10 text-sm leading-7 text-white/60 transition duration-500 group-hover:text-white/80">
            Персональные рекомендации
            и ручная работа флориста
          </p>
        </div>

      </div>

    </div>
  </div>
</section>
            {/* СОЗДАЙ БУКЕТ ЗА 3 ШАГА */}
<section>
  <div className="mx-auto max-w-[1400px]">

    <div className="mb-12 text-center">
      <h2 className="mb-4 text-4xl font-semibold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.08)]">
        Создайте букет за 3 шага
      </h2>

      <p className="text-white/80">
        Простой и удобный процесс оформления
        индивидуального букета
      </p>
    </div>

    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

      <div
        className="
          group
          relative
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-[#111]
          px-8
          py-8
          text-center
          transition-all
          duration-500

          hover:-translate-y-2
          hover:border-[#7c3aed]
          hover:bg-[#15131d]
          hover:shadow-[0_0_40px_rgba(124,58,237,0.35)]

          before:absolute
          before:inset-0
          before:bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.18),transparent_70%)]
          before:opacity-0
          before:transition
          before:duration-500

          hover:before:opacity-100
        "
      >
        <div className="relative z-10">

          <div className="mb-4 text-3xl font-semibold text-[#e7c6b3] transition duration-500 group-hover:scale-110">
            01
          </div>

          <h3 className="mb-3 text-lg font-semibold text-white transition duration-500 group-hover:text-[#e7c6b3]">
            Выберите цветы
          </h3>

          <p className="text-sm leading-7 text-white/60 transition duration-500 group-hover:text-white/80">
            Подберите цветы из каталога
            для будущей композиции
          </p>

        </div>
      </div>

      <div
        className="
          group
          relative
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-[#111]
          px-8
          py-8
          text-center
          transition-all
          duration-500

          hover:-translate-y-2
          hover:border-[#7c3aed]
          hover:bg-[#15131d]
          hover:shadow-[0_0_40px_rgba(124,58,237,0.35)]

          before:absolute
          before:inset-0
          before:bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.18),transparent_70%)]
          before:opacity-0
          before:transition
          before:duration-500

          hover:before:opacity-100
        "
      >
        <div className="relative z-10">

          <div className="mb-4 text-3xl font-semibold text-[#e7c6b3] transition duration-500 group-hover:scale-110">
            02
          </div>

          <h3 className="mb-3 text-lg font-semibold text-white transition duration-500 group-hover:text-[#e7c6b3]">
            Соберите композицию
          </h3>

          <p className="text-sm leading-7 text-white/60 transition duration-500 group-hover:text-white/80">
            Используйте 3D-конструктор
            для визуальной сборки букета
          </p>

        </div>
      </div>

      <div
        className="
          group
          relative
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-[#111]
          px-8
          py-8
          text-center
          transition-all
          duration-500

          hover:-translate-y-2
          hover:border-[#7c3aed]
          hover:bg-[#15131d]
          hover:shadow-[0_0_40px_rgba(124,58,237,0.35)]

          before:absolute
          before:inset-0
          before:bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.18),transparent_70%)]
          before:opacity-0
          before:transition
          before:duration-500

          hover:before:opacity-100
        "
      >
        <div className="relative z-10">

          <div className="mb-4 text-3xl font-semibold text-[#e7c6b3] transition duration-500 group-hover:scale-110">
            03
          </div>

          <h3 className="mb-3 text-lg font-semibold text-white transition duration-500 group-hover:text-[#e7c6b3]">
            Оформите заказ
          </h3>

          <p className="text-sm leading-7 text-white/60 transition duration-500 group-hover:text-white/80">
            Укажите доставку и получите
            готовый авторский букет
          </p>

        </div>
      </div>

    </div>

  </div>
</section>
      {/* ХИТЫ СЕЗОНА */}
<section>
  <div className="mx-auto max-w-[1400px]">

    <div className="mb-10 flex items-center justify-between">
      <h2 className="text-4xl font-semibold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.08)]">
        Хиты сезона
      </h2>

      <div className="flex gap-3">
        <button
          onClick={() => scroll('left')}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#111] text-white transition hover:border-white/20"
        >
          ←
        </button>

        <button
          onClick={() => scroll('right')}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#111] text-white transition hover:border-white/20"
        >
          →
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 gap-8 xl:grid-cols-[380px_1fr]">

      {/* КРУГЛОЕ 3D ИЗОБРАЖЕНИЕ */}
      <div className="flex items-center justify-center">
        <div className="relative h-[420px] w-[420px] overflow-hidden rounded-full border border-[#e7c6b3]/30 bg-[#111] shadow-[0_0_80px_rgba(231,198,179,0.08)]">

          <model-viewer
            src="/models/cc0__satsuki_azalea_rhododendron_indicum.glb"
            alt="3D букет"
            camera-controls
            auto-rotate
            auto-rotate-delay="0"
            camera-orbit="0deg 75deg 1.8m"
            field-of-view="24deg"
            exposure="1"
            shadow-intensity="0.8"
            environment-image="neutral"
            disable-zoom
            interaction-prompt="none"
            style={{
              width: '100%',
              height: '100%',
              background: 'transparent',
            }}
          />

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
            <p className="text-3xl font-semibold text-white">
              3D
            </p>
          </div>

        </div>
      </div>

      {/* КАРТОЧКИ */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto no-scrollbar"
      >
        {[
          {
            img: '/images/0b59a46b3b8daf9f56007043b9667d19.jpg',
            title: 'Красные лилии',
            subtitle: 'Романтичная композиция',
            price: 220
          },
          {
            img: '/images/2dd5814c8734bc2ca4f8e7f07e7d26f5.jpg',
            title: 'Пионы',
            subtitle: 'Классика в новом исполнении',
            price: 150
          },
          {
            img: '/images/3a3cb6333985111d4554f7ccb46abd05.jpg',
            title: 'Жёлтые розы',
            subtitle: 'Объём и выразительность',
            price: 300
          },
          {
            img: '/images/9dd84aa57afd1cb070068ea10073347a.jpg',
            title: 'Синие тюльпаны',
            subtitle: 'Минимализм и лёгкость',
            price: 90
          }
        ].map((item, i) => (
          <div
            key={i}
            className="group min-w-[280px] overflow-hidden rounded-[24px] border border-white/10 bg-[#111] transition duration-500 hover:-translate-y-2 hover:border-white/20"
          >
            <div className="overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                className="h-[220px] w-full object-cover transition duration-700 group-hover:scale-[1.06]"
              />
            </div>

            <div className="p-5">
              <h3 className="mb-2 text-lg font-semibold text-white">
                {item.title}
              </h3>

              <p className="mb-4 text-sm leading-7 text-white/60">
                {item.subtitle}
              </p>

              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">
                  от {item.price} ₽
                </span>

                <Link
                  to="/constructor"
                  className="rounded-xl border border-[#e7c6b3] px-4 py-2 text-sm font-medium text-[#e7c6b3] transition hover:bg-[#e7c6b3] hover:text-black"
                >
                  Выбрать
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  </div>
</section>

    {/* CTA БЛОК */}
<section className="pt-10">
  <div className="w-full px-6">

    <div
      className="overflow-hidden rounded-[36px] border border-[#cfa68d]/40"
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(8,8,12,0.35),
            rgba(8,8,12,0.35)
          ),
          url("/images/flower1.png")
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "320px",
      }}
    >
      <div className="flex min-h-[320px] items-center px-12 xl:px-16">

        <div className="max-w-[620px]">

          <h2 className="text-3xl font-semibold leading-tight text-white xl:text-5xl">
            Создайте новый букет
          </h2>

          <p className="mt-6 text-xl text-white/80 xl:text-2xl">
            в нашем 3D-конструкторе
          </p>

          <div className="mt-12">
            <Link
              to="/constructor"
              className="group inline-flex items-center gap-6 text-[#d8ab90]"
            >
              <span className="border-b border-[#d8ab90] pb-2 text-2xl font-medium xl:text-4xl">
                Создать букет
              </span>

              <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full border border-[#d8ab90] text-4xl transition group-hover:scale-110">
                →
              </span>
            </Link>
          </div>

        </div>

      </div>
    </div>

  </div>
</section>
      {/* FOOTER */}
      <footer className="border-t border-white/10 pt-20 pb-10">
        <div className="mx-auto max-w-[1400px]">

          <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-4">

            {/* BRAND */}
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.25em] text-[#d7b8aa]">
                Atelier Botanique
              </p>

              <h3 className="mb-5 text-2xl font-semibold">
                Цветы как искусство
              </h3>

              <p className="leading-8 text-white/50">
                Авторские букеты, премиальная флористика
                и индивидуальный подход к каждой композиции.
              </p>
            </div>

                        {/* MENU */}
            <div>
              <h4 className="mb-5 text-lg font-medium">
                Навигация
              </h4>

              <div className="flex flex-col gap-4 text-white/60">
                <Link to="/" className="transition hover:text-white">
                  Главная
                </Link>

                <Link to="/catalog" className="transition hover:text-white">
                  Каталог
                </Link>

                <Link to="/constructor" className="transition hover:text-white">
                  Конструктор
                </Link>

                <Link to="/checkout" className="transition hover:text-white">
                  Доставка
                </Link>
              </div>
            </div>

            {/* CONTACTS */}
            <div>
              <h4 className="mb-5 text-lg font-medium">
                Контакты
              </h4>

              <div className="space-y-4 text-white/60 leading-7">
                <p>+7 (999) 123-45-67</p>
                <p>info@atelierbotanique.ru</p>
                <p>Москва, ул. Цветочная, 21</p>
              </div>
            </div>

            {/* SOCIAL */}
            <div>
              <h4 className="mb-5 text-lg font-medium">
                Социальные сети
              </h4>

              <div className="flex flex-col gap-4 text-white/60">
                <a href="#" className="transition hover:text-white">
                  Instagram
                </a>

                <a href="#" className="transition hover:text-white">
                  Telegram
                </a>

                <a href="#" className="transition hover:text-white">
                  WhatsApp
                </a>
              </div>
            </div>

          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/40 md:flex-row md:items-center md:justify-between">
            <p>
              © 2026 Atelier Botanique. Все права защищены.
            </p>

            <p>
              Premium Flower Experience
            </p>
          </div>

        </div>
      </footer>

    </div>
  )
}

export default HomePage