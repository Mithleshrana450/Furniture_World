import { Link } from 'react-router'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="grid min-h-[60vh] place-items-center px-gutter text-center">
      <div>
        <p className="font-label text-xs uppercase tracking-[0.16em] text-muted-foreground">404</p>
        <h1 className="mt-3 text-3xl md:text-4xl">This page does not exist</h1>
        <p className="mx-auto mt-3 max-w-prose text-muted-foreground">
          The address may be mistyped, or the page may have moved.
        </p>
        <Button asChild className="mt-8">
          <Link to="/">Back to home</Link>
        </Button>
      </div>
    </main>
  )
}
