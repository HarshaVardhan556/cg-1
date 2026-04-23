import Link from 'next/link'

type BreadcrumbItem = {
  label: string
  href?: string
}

type BreadcrumbsProps = {
  items: BreadcrumbItem[]
  className?: string
}

export default function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-[0.15em]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
              {item.href && !isLast ? (
                <Link href={item.href} className="text-[#0F172A]/65 hover:text-[#0F172A] link-underline transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-[#0F172A]/95">{item.label}</span>
              )}
              {!isLast ? <span className="text-[#0F172A]/40">/</span> : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
