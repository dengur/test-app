export type ArticleTopic = "technology" | "finance" | "sports" | "health"

export type Article = {
  id: string
  title: string
  topic: ArticleTopic
  publishedAt: string
}

export type ArticleSort = "date" | "title"

export type TopicFilter = ArticleTopic | "all"
