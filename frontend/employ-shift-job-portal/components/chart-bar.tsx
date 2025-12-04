"use client"

export function BarChart({ data, title }: { data: any[]; title?: string }) {
  const maxValue = Math.max(...data.map((d) => d.value))

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      {title && <h3 className="font-bold text-lg mb-4">{title}</h3>}
      <div className="flex items-end justify-center gap-4 h-64">
        {data.map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div
              className="bg-gradient-primary rounded-t-md w-12 transition-smooth hover:opacity-80"
              style={{ height: `${(item.value / maxValue) * 200}px` }}
            />
            <span className="text-xs text-gray-600 font-medium">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
