import { Metadata } from 'next'
import {
  QueryClient,
  dehydrate,
  HydrationBoundary,
} from '@tanstack/react-query'
import { fetchNotes } from '@/lib/api'
import NotesClient from './Notes.client'

type Props = {
  params: Promise<{ slug: string[] }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const tag = slug[0] || 'All'

  return {
    title: `Notes: ${tag} | NoteHub`,
    description: `Browse your notes filtered by the tag: ${tag}.`,
    openGraph: {
      title: `Notes in ${tag} | NoteHub`,
      description: `View all your ${tag} related notes in one place.`,
      url: `https://notehub.com/notes/filter/${tag}`,
      images: [
        {
          url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
          width: 1200,
          height: 630,
          alt: `Notes filtered by ${tag}`,
        },
      ],
    },
  }
}

export default async function FilterPage({ params }: Props) {
  const { slug } = await params
  const slugTag = slug[0]

  const apiTag = slugTag === 'all' ? '' : slugTag

  const queryClient = new QueryClient()

  await queryClient.prefetchQuery({
    queryKey: ['notes', 1, '', apiTag],
    queryFn: () => fetchNotes(1, 12, '', apiTag),
  })

  const dehydratedState = dehydrate(queryClient)

  return (
    <HydrationBoundary state={dehydratedState}>
      <NotesClient tag={slugTag} />
    </HydrationBoundary>
  )
}
