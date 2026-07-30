import { useEffect } from "react";
import { Link } from "react-router";
import Button from "../components/ui/Button";
import { categories } from "../data/rooms";

export default function Home() {
  useEffect(() => {
    document.title = "Hotel360 — Virtual Tour Experience";
  }, []);

  return (
    <section className="flex flex-1 flex-col items-center justify-center px-4 py-12 sm:py-20">
      {/* Hero Section */}
      <div className="text-center mb-12 max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-4">
          Hotel 360
        </h1>
        <p className="text-lg text-secondary mb-2">
          Premium hotel virtual tour experience
        </p>
        <p className="text-base text-gray-600">
          Explore a seamless hotel journey across exterior, lobby, and premium
          suites in 360°.
        </p>
      </div>

      {/* CTA Buttons */}
      <div className="mb-12 flex flex-col sm:flex-row gap-4">
        <Link to="/rooms">
          <Button variant="primary" size="lg" className="gap-2">
            Explore Spaces
          </Button>
        </Link>
        <Link to="/tour">
          <Button variant="accent" size="lg" className="gap-2">
            Start Hotel Tour
          </Button>
        </Link>
      </div>

      {/* Category Preview */}
      <div className="w-full max-w-2xl mb-8">
        <p className="text-center text-secondary mb-6 font-semibold">
          Browse by Category
        </p>
        <div className="grid grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link key={cat.id} to={`/category/${cat.id}`} className="group">
              <div className="bg-base-100 border border-base-200 rounded-lg p-4 text-center hover:border-primary hover:bg-primary/5 transition cursor-pointer">
                <div className="text-3xl mb-2">{cat.icon}</div>
                <div className="font-semibold text-sm text-primary group-hover:underline">
                  {cat.label}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="w-full flex justify-center">
        <div className="w-full max-w-2xl bg-base-100 rounded-lg p-6 sm:p-8 border border-base-200 text-center">
          <h2 className="font-bold text-lg text-primary mb-4">Why Hotel360?</h2>

          <ul className="space-y-3 inline-flex flex-col items-center">
            <li className="flex gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-sm">
                Fully immersive 360° panoramic views
              </span>
            </li>

            <li className="flex gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-sm">
                Interactive room tours with hotspots
              </span>
            </li>

            <li className="flex gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-sm">
                Smooth navigation on desktop & mobile
              </span>
            </li>

            <li className="flex gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-sm">
                Fullscreen support for complete immersion
              </span>
            </li>

            <li className="flex gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-sm">
                Curated collection of professional spaces
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
