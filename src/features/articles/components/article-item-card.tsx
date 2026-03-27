import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Article } from "@/features/articles/types"
import { formatArticleDate } from "@/features/articles/utils/date"

type ArticleItemCardProps = {
  article: Article
}

export function ArticleItemCard({ article }: ArticleItemCardProps) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>{article.title}</CardTitle>
        <CardDescription>
          Published on {formatArticleDate(article.publishedAt)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Topic</span>
          <Badge variant="secondary" className="capitalize">
            {article.topic}
          </Badge>
        </div>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <span className="text-xs text-muted-foreground">
          Published at {article.publishedAt}
        </span>
      </CardFooter>
    </Card>
  )
}
