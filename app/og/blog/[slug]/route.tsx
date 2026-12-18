import { getBlogPosts } from 'app/blog/utils'
import { shareCard } from '../../card'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> | { slug: string } }
) {
  const { slug } = await params
  const post = getBlogPosts().find((post) => post.slug === slug)
  if (!post) return new Response('Post not found', { status: 404 })

  return shareCard(post.metadata.title, post.metadata.publishedAt)
}
