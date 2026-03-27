import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { articles } from "@/data/articles"
import { ArticleFilters } from "@/features/articles/components/article-filters"
import { ArticleList } from "@/features/articles/components/article-list"
import { useArticleFilters } from "@/features/articles/hooks/use-article-filters"

export function App() {
  const {
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    topicFilter,
    setTopicFilter,
    topics,
    visibleArticles,
  } = useArticleFilters(articles)

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-5xl flex-col gap-6 px-4 py-8 md:px-6">
      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Article List
        </h1>
        <p className="text-sm text-muted-foreground">
          Filter and sort a static list of articles by topic, date, and title.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Browse Articles</CardTitle>
          <CardDescription>
            Showing {visibleArticles.length} of {articles.length} article(s)
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <ArticleFilters
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            topicFilter={topicFilter}
            onTopicFilterChange={setTopicFilter}
            topics={topics}
          />
          <ArticleList articles={visibleArticles} />
        </CardContent>
      </Card>
    </main>
  )
}

export default App
