import React, { ReactNode } from 'react'

export function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
      {children}
    </label>
  )
}

export function SectionHeading({
  title,
  description,
  action,
}: {
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-200 pb-4">
      <div>
        <h2 className="text-lg font-bold tracking-tight text-gray-900">{title}</h2>
        {description && (
          <p className="mt-0.5 text-xs text-gray-500 leading-relaxed max-w-3xl">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
