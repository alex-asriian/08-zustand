import { Metadata } from 'next'
import NoteForm from '@/components/NoteForm/NoteForm'
import css from './CreateNote.module.css'

export const metadata: Metadata = {
  title: 'Create a New Note | NoteHub',
  description: 'Easily create and save your new notes with NoteHub.',
  openGraph: {
    title: 'Create a New Note | NoteHub',
    description: 'Use NoteHub to quickly capture your ideas and tasks.',
    url: 'https://08-zustand-rho-blond.vercel.app/notes/action/create',
    images: [
      {
        url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
        width: 1200,
        height: 630,
        alt: 'Create New Note',
      },
    ],
  },
}

export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  )
}
