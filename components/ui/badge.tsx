import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import type * as React from 'react'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center gap-1 rounded-full font-medium leading-none whitespace-nowrap [&_svg]:pointer-events-none',
  {
    variants: {
      variant: {
        default: 'bg-primary/10 text-primary',
        muted: 'bg-muted text-muted-foreground',
        success: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400',
        warn: 'bg-amber-500/12 text-amber-600 dark:text-amber-400',
        destructive: 'bg-destructive/12 text-destructive',
        outline: 'border border-border text-muted-foreground',
        solid: 'bg-primary text-primary-foreground'
      },
      size: {
        default: 'px-2 py-0.5 text-[0.6875rem] [&_svg]:size-3',
        xs: 'px-1.5 py-px text-[0.625rem] [&_svg]:size-2.5',
        overlay: 'h-2 min-w-2 justify-center rounded-[4px] px-px text-[7px] font-semibold tabular-nums'
      }
    },
    defaultVariants: { variant: 'default', size: 'default' }
  }
)

export interface BadgeProps extends React.ComponentProps<'span'>, VariantProps<typeof badgeVariants> {
  asChild?: boolean
}

export function Badge({ asChild = false, className, size, variant, ...props }: BadgeProps) {
  const Comp = asChild ? Slot.Root : 'span'

  return <Comp className={cn(badgeVariants({ size, variant }), className)} data-slot="badge" {...props} />
}

export { badgeVariants }
