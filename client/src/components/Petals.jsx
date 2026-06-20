function Petals() {
  const petals = Array.from({ length: 12 })

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {petals.map((_, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${6 + Math.random() * 5}s`
          }}
        />
      ))}
    </div>
  )
}

export default Petals