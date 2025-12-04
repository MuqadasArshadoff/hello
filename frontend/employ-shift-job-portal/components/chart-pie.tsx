"use client"

export function PieChart({ data, title }: { data: any[]; title?: string }) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  const colors = ["#FF0FB7", "#7A1FFF", "#F252CE", "#FF52D1"]

  let currentAngle = 0
  const slices = data.map((item, i) => {
    const sliceAngle = (item.value / total) * 360
    const startAngle = currentAngle
    const endAngle = currentAngle + sliceAngle
    currentAngle = endAngle

    const startRad = (startAngle * Math.PI) / 180
    const endRad = (endAngle * Math.PI) / 180

    const x1 = 50 + 40 * Math.cos(startRad)
    const y1 = 50 + 40 * Math.sin(startRad)
    const x2 = 50 + 40 * Math.cos(endRad)
    const y2 = 50 + 40 * Math.sin(endRad)

    const largeArc = sliceAngle > 180 ? 1 : 0
    const pathD = `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`

    return { pathD, color: colors[i % colors.length], label: item.name }
  })

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      {title && <h3 className="font-bold text-lg mb-4">{title}</h3>}
      <div className="flex items-center justify-center gap-8">
        <svg className="w-48 h-48" viewBox="0 0 100 100">
          {slices.map((slice, i) => (
            <path key={i} d={slice.pathD} fill={slice.color} opacity="0.8" />
          ))}
        </svg>
        <div className="flex flex-col gap-2">
          {slices.map((slice, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: slice.color }} />
              <span className="text-sm text-gray-600">{slice.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
