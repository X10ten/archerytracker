import { Badge } from "@/components/ui/badge"
import { DIVISION_CODES, type DivisionCode } from "@/lib/mock-data"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import Link from "next/link"

interface DivisionBadgeProps {
  code: DivisionCode
  clickable?: boolean
}

export function DivisionBadge({ code, clickable = false }: DivisionBadgeProps) {
  const division = DIVISION_CODES[code]

  const badge = <Badge className={`${division.color} text-white hover:opacity-90 transition-opacity`}>{code}</Badge>

  const content = (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          {clickable ? <Link href={`/rankings?division=${code}`}>{badge}</Link> : badge}
        </TooltipTrigger>
        <TooltipContent>
          <p>{division.name}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )

  return content
}
