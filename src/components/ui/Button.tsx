import type { ComponentProps } from 'react'

const variants = {
  primary: 'bg-navy-deep text-white hover:bg-navy',
  outline: 'border border-navy-deep bg-white text-navy-deep hover:bg-canvas',
  subtle: 'border-2 border-line bg-white text-muted hover:border-muted/50 hover:text-ink',
  danger: 'bg-danger text-white hover:bg-danger/90',
}

interface ButtonProps extends ComponentProps<'button'> {
  variant?: keyof typeof variants
}

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 font-medium whitespace-nowrap transition-colors ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
