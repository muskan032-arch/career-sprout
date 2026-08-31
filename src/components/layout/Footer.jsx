import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">

          <div>
            <h3 className="text-xl font-bold">
              🌱 CareerSprout
            </h3>

            <p className="mt-4 text-sm leading-6 text-slate-400">
              Helping students discover their direction, build valuable
              skills, and grow toward meaningful career goals.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Explore</h4>

            <div className="space-y-3 text-sm text-slate-400">
              <Link to="/careers" className="block hover:text-white">
                Careers
              </Link>

              <Link to="/resources" className="block hover:text-white">
                Resources
              </Link>

              <Link to="/roadmaps" className="block hover:text-white">
                Roadmaps
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Career Growth</h4>

            <div className="space-y-3 text-sm text-slate-400">
              <Link to="/assessment" className="block hover:text-white">
                Assessment
              </Link>

              <Link to="/projects" className="block hover:text-white">
                Projects
              </Link>

              <Link to="/interview" className="block hover:text-white">
                Interview Preparation
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>

            <div className="space-y-3 text-sm text-slate-400">
              <Link to="/about" className="block hover:text-white">
                About
              </Link>

              <Link to="/contact" className="block hover:text-white">
                Contact
              </Link>

              <Link to="/privacy" className="block hover:text-white">
                Privacy
              </Link>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 text-sm text-slate-500">
          © 2026 CareerSprout. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;