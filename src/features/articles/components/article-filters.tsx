import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { ArticleSort, TopicFilter } from "@/features/articles/types"

type ArticleFiltersProps = {
  searchQuery: string
  onSearchQueryChange: (value: string) => void
  sortBy: ArticleSort
  onSortByChange: (value: ArticleSort) => void
  topicFilter: TopicFilter
  onTopicFilterChange: (value: TopicFilter) => void
  topics: string[]
}

export function ArticleFilters({
  searchQuery,
  onSearchQueryChange,
  sortBy,
  onSortByChange,
  topicFilter,
  onTopicFilterChange,
  topics,
}: ArticleFiltersProps) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <div className="flex flex-col gap-2 text-sm">
        <span>Search title</span>
        <Input
          type="search"
          placeholder="Type to search..."
          value={searchQuery}
          onChange={(event) => onSearchQueryChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2 text-sm">
        <span>Sort by</span>
        <Select
          value={sortBy}
          onValueChange={(value) => onSortByChange(value as ArticleSort)}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Choose sorting" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="date">Date (newest first)</SelectItem>
              <SelectItem value="title">Title (A → Z)</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2 text-sm">
        <span>Filter by topic</span>
        <Select
          value={topicFilter}
          onValueChange={(value) => onTopicFilterChange(value as TopicFilter)}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Choose topic" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="all">All topics</SelectItem>
              {topics.map((topic) => (
                <SelectItem key={topic} value={topic} className="capitalize">
                  {topic}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
