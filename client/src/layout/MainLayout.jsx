import Header from '../components/Header'

function MainLayout({ children }) {
  return (
    <div>
      <Header />
      <main className="w-full px-6 xl:px-10 2xl:px-14">
        {children}
      </main>
    </div>
  )
}

export default MainLayout