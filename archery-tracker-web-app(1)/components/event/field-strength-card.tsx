import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UsersIcon, TrendingUpIcon } from "lucide-react"

interface FieldStrengthCardProps {
  fieldStrength: number
  participantCount: number
}

export function FieldStrengthCard({ fieldStrength, participantCount }: FieldStrengthCardProps) {
  // Determine field strength level
  let strengthLevel = "Regional"
  let strengthColor = "text-chart-2"

  if (fieldStrength >= 1200) {
    strengthLevel = "Elite"
    strengthColor = "text-chart-3"
  } else if (fieldStrength >= 1100) {
    strengthLevel = "National"
    strengthColor = "text-chart-4"
  } else if (fieldStrength >= 1000) {
    strengthLevel = "Competitive"
    strengthColor = "text-chart-1"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Field Analysis</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg border p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <TrendingUpIcon className="h-4 w-4" />
            <span>Field Strength</span>
          </div>
          <div className={`mt-2 text-3xl font-bold ${strengthColor}`}>{fieldStrength.toFixed(0)}</div>
          <div className="mt-1 text-sm font-medium text-muted-foreground">{strengthLevel} Level</div>
        </div>

        <div className="rounded-lg border p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <UsersIcon className="h-4 w-4" />
            <span>Participants</span>
          </div>
          <div className="mt-2 text-3xl font-bold">{participantCount}</div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Avg. ELO</span>
            <span className="font-medium">{fieldStrength.toFixed(0)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
