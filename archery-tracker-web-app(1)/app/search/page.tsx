import { SearchResults } from "@/components/search/search-results"
import { SearchIcon } from "lucide-react"
import { searchMockData } from "@/lib/mock-data"
import { SearchBar } from "@/components/search-bar"

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {
  const params = await searchParams
  const query = params.query || ""
  const type = params.type || "all"

  const results = query.length >= 2 ? searchMockData(query) : { athletes: [], events: [], clubs: [] }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <SearchIcon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Search</h1>
              {query && <p className="text-muted-foreground">Results for &quot;{query}&quot;</p>}
            </div>
          </div>
          <SearchBar defaultValue={query} />
        </div>

        <SearchResults
          query={query}
          type={type}
          athletes={results.athletes}
          events={results.events}
          clubs={results.clubs}
        />
      </div>
    </div>
  )
}
