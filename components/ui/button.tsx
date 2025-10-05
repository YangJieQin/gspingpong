import * as React from 'react'
import { cn } from '@/lib/utils'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({ className, variant='primary', size='md', ...props }: Props) {
  const base = 'inline-flex items-center justify-center font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded-btn'
  const variants = {
    primary: 'bg-primary text-white hover:opacity-90 focus-visible:ring-secondary',
    secondary: 'bg-secondary text-white hover:opacity-90 focus-visible:ring-primary',
    ghost: 'bg-transparent text-primary hover:bg-primary/10 focus-visible:ring-primary'
  }[variant]
  const sizes = { sm: 'h-9 px-3 text-sm', md: 'h-11 px-5', lg: 'h-12 px-6 text-lg' }[size]
  return <button className={cn(base, variants, sizes, className)} {...props} />
}
