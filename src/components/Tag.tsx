interface TagProps {
  children: string
  inverse?: boolean
}

export function Tag({ children, inverse = false }: TagProps) {
  return (
    <span className={inverse ? 'rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-zinc-300' : 'rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200'}>
      {children}
    </span>
  )
}
