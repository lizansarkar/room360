import { useEffect } from 'react'
import { Link } from 'react-router'
import Button from '../components/ui/Button'

function NotFound() {
  useEffect(() => {
    document.title = '404 Not Found — Hotel360'
  }, [])

  return (
    <section className="flex flex-1 flex-col items-center justify-center px-4 py-12">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <p className="mt-4 text-xl font-semibold text-secondary">Page Not Found</p>
      <p className="mt-2 text-center text-base-content/70">
        The page you are looking for does not exist.
      </p>
      <div className="mt-8">
        <Link to="/">
          <Button variant="primary">Go Home</Button>
        </Link>
      </div>
    </section>
  )
}

export default NotFound
