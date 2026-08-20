import Link from "next/link"
import { getPosts } from "@/app/lib/posts"


export default async function PostsPage() {
  const posts = await getPosts()

  const postElements = posts.map((post) => (
    <li key={post.id} className="post-item">
      <Link href={`/posts/${post.id}`}>
        <h2>{post.title}</h2>
      </Link>
    </li>
  ))

  return (
    <div className="posts-container">
      <h1 className="text-print-dark text-lg mb-8 font-bold">Blog Posts</h1>
      <ul className="posts-list">
        {postElements}
      </ul>
    </div>
  )
}