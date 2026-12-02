import { cva, type VariantProps } from 'class-variance-authority'

export const controlVariants = cva(
  'desktop-input-chrome w-full min-w-0 rounded-[24px] border border-border text-xs leading-4 text-foreground outline-none transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40',
  {
    variants: {
      size: {
        xs: 'rounded-[24px] px-2.5 py-0.5 text-[0.6875rem] leading-4',
        sm: 'rounded-[24px] px-3 py-1',
        default: 'px-3.5 py-1.5',
        lg: 'rounded-[24px] px-4 py-2 text-sm leading-5'
      }
    },
    defaultVariants: {
      size: 'default'
    }
  }
)

export type ControlVariantProps = VariantProps<typeof controlVariants>
