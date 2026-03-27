import { useMemo, useState } from "react"

import type {
  Article,
  ArticleSort,
  TopicFilter,
} from "@/features/articles/types"
import {
  getTopicOptions,
  getVisibleArticles,
} from "@/features/articles/utils/article-filters"

type UseArticleFiltersResult = {
  searchQuery: string
  setSearchQuery: (value: string) => void
  sortBy: ArticleSort
  setSortBy: (value: ArticleSort) => void
  topicFilter: TopicFilter
  setTopicFilter: (value: TopicFilter) => void
  topics: string[]
  visibleArticles: Article[]
}

export function useArticleFilters(
  articles: Article[]
): UseArticleFiltersResult {
  const [sortBy, setSortBy] = useState<ArticleSort>("date")
  const [topicFilter, setTopicFilter] = useState<TopicFilter>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const topics = useMemo(() => getTopicOptions(articles), [articles])

  const visibleArticles = useMemo(
    () => getVisibleArticles(articles, topicFilter, sortBy, searchQuery),
    [articles, topicFilter, sortBy, searchQuery]
  )

  return {
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    topicFilter,
    setTopicFilter,
    topics,
    visibleArticles,
  }
}
