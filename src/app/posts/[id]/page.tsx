import type { Post } from "@/app/types/post"

type PostDetailPageProps = {
  params: Promise<{
    id: string
  }>
}

// params attend une promesse ==> async function
export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { id } = await params


  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)

  if (!response.ok) {
    throw new Error("Failed to fetch post")
  }

  const post: Post = await response.json()


  return (
    <main>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </main>
  )
}