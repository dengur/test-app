import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import type { Article } from "@/features/articles/types"

import { ArticleItemCard } from "./article-item-card"

type ArticleListProps = {
  articles: Article[]
}

export function ArticleList({ articles }: ArticleListProps) {
  if (articles.length === 0) {
    return (
      <Empty className="border">
        <EmptyHeader>
          <EmptyTitle>No articles found</EmptyTitle>
          <EmptyDescription>
            Try another topic, sort option, or search phrase.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {articles.map((article) => (
        <ArticleItemCard key={article.id} article={article} />
      ))}
    </div>
  )
}
