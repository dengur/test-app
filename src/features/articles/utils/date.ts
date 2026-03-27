const dateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" })

export function formatArticleDate(publishedAt: string): string {
  return dateFormatter.format(new Date(publishedAt))
}
