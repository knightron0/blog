import { shareCard } from './card'

export function GET(request: Request) {
  const title = new URL(request.url).searchParams.get('title') || 'Sarthak Mangla'
  return shareCard(title)
}
