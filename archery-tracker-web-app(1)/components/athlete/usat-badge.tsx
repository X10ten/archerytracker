import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface USATBadgeProps {
  current: boolean
  years: number[]
}

export function USATBadge({ current, years }: USATBadgeProps) {
  if (current) {
    return (
      <Badge className="bg-primary/10 text-primary font-semibold border border-primary/20 px-2.5 py-0.5 text-xs tracking-wide">
        USAT
      </Badge>
    )
  }

  if (years.length > 0) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Badge className="bg-muted text-muted-foreground font-medium border border-border px-2.5 py-0.5 text-xs tracking-wide cursor-help">
              USAT
            </Badge>
          </TooltipTrigger>
          <TooltipContent>
            <p>This athlete was a former member of USAT</p>
            <p className="text-xs text-muted-foreground mt-1">Years: {years.join(", ")}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
  }

  return null
}
