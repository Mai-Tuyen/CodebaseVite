import { cn } from '../../utils/cn'

export const H1 = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return <h1 className={cn('text-2xl font-bold', className)}>{children}</h1>
}
