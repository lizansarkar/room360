import { Link } from 'react-router'
import Button from '../components/ui/Button'

function Home() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-4 py-12 sm:py-16">
      <h1 className="text-center text-3xl font-bold text-primary sm:text-4xl">
        Room360 App Started
      </h1>
      <p className="mt-4 max-w-md text-center text-base text-secondary/80">
        Mobile-first foundation is ready. Open the 360&deg; room to explore the panorama viewer.
      </p>
      <div className="mt-8">
        <Link to="/room/1">
          <Button variant="primary" size="lg">
            View 360 Room
          </Button>
        </Link>
      </div>
    </section>
  )
}

export default Home
