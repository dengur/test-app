import type {
  Article,
  TopicFilter,
  ArticleSort,
} from "@/features/articles/types"

function getTopicOptions(articles: Article[]): string[] {
  return Array.from(new Set(articles.map((article) => article.topic))).sort()
}

function getVisibleArticles(
  articles: Article[],
  topicFilter: TopicFilter,
  sortBy: ArticleSort,
  searchQuery: string
): Article[] {
  const normalizedQuery = searchQuery.trim().toLowerCase()

  return articles
    .filter((article) => {
      const matchesTopic =
        topicFilter === "all" || article.topic === topicFilter
      const matchesSearch =
        normalizedQuery.length === 0 ||
        article.title.toLowerCase().includes(normalizedQuery)
      return matchesTopic && matchesSearch
    })
    .sort((firstArticle, secondArticle) => {
      if (sortBy === "title") {
        return firstArticle.title.localeCompare(secondArticle.title)
      }
      return (
        new Date(secondArticle.publishedAt).getTime() -
        new Date(firstArticle.publishedAt).getTime()
      )
    })
}

export { getTopicOptions, getVisibleArticles }
