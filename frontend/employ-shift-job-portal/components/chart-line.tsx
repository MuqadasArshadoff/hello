"use client"

export function LineChart({ data, title }: { data: any[]; title?: string }) {
  const maxValue = Math.max(...data.map((d) => d.value))
  const minValue = 0
  const range = maxValue - minValue

  const points = data.map((item, i) => {
    const x = (i / (data.length - 1)) * 100
    const y = 100 - ((item.value - minValue) / range) * 100
    return { x, y, ...item }
  })

  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      {title && <h3 className="font-bold text-lg mb-4">{title}</h3>}
      <svg className="w-full h-64" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path d={pathD} stroke="url(#gradient)" strokeWidth="2" fill="none" />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF0FB7" />
            <stop offset="100%" stopColor="#7A1FFF" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
