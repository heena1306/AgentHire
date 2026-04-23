export function AppBackground({ dense = false }: { dense?: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050816]">
      <div className="absolute inset-0 bg-[#050816]" />

      {dense ? (
        <div
          className="absolute inset-0 opacity-[0.09]"
          style={{
            background:
              'radial-gradient(circle at 12% 12%, rgba(59,130,246,0.22), transparent 30%), radial-gradient(circle at 88% 86%, rgba(139,92,246,0.2), transparent 34%)',
          }}
        />
      ) : null}

      <div className="noise-overlay" aria-hidden />
    </div>
  )
}
