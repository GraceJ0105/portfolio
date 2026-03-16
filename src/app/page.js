import Project from "./components/Project";
import projects from "./utils/Projects";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <a href="#" className="text-xl font-bold text-blue-800">
            Grace Johnson
          </a>
          <ul className="flex space-x-6 text-sm md:text-base font-medium">
            <li>
              <a href="#" className="hover:text-blue-800">
                Home
              </a>
            </li>
            <li>
              <a href="#about-section" className="hover:text-blue-800">
                About
              </a>
            </li>
            <li>
              <a href="#projects-section" className="hover:text-blue-800">
                Projects
              </a>
            </li>
            <li>
              <a href="#contact-section" className="hover:text-blue-800">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 px-4 max-w-5xl mx-auto">
        {/* About */}
        <section id="about-section" className="mb-12">
          <h2 className="text-3xl font-bold mb-6">[README]</h2>
          <div className="space-y-6 text-lg leading-relaxed">
            <p className="text-2xl font-semibold mb-4">Hi 👋 I&apos;m Grace.</p>

            <p>
              I&apos;m a software engineer focused on building{" "}
              <span className="font-semibold text-blue-800">
                reliable, user-focused web applications
              </span>
              . My recent work has centred on{" "}
              <span className="font-semibold text-blue-800">React</span> and{" "}
              <span className="font-semibold text-blue-800">TypeScript</span>,
              delivering customer-facing features in fast-moving environments —
              including contributing to a{" "}
              <span className="font-semibold text-blue-800">
                9M+ user data migration
              </span>{" "}
              and helping ship a new{" "}
              <span className="font-semibold text-blue-800">
                integrated betslip experience
              </span>{" "}
              connecting users with partner bookmakers.
            </p>

            <p>
              I enjoy solving complex problems and turning{" "}
              <span className="font-semibold text-blue-800">
                messy legacy systems into maintainable, scalable code
              </span>
              . I&apos;ve worked closely with product, design, and external
              stakeholders to deliver features that balance technical quality
              with real user needs.
            </p>

            <p>
              My current toolkit includes{" "}
              <span className="font-semibold text-blue-800">React</span>,{" "}
              <span className="font-semibold text-blue-800">TypeScript</span>,{" "}
              <span className="font-semibold text-blue-800">Next.js</span>,{" "}
              <span className="font-semibold text-blue-800">SQL</span>, and{" "}
              <span className="font-semibold text-blue-800">Java</span>, and
              I&apos;m increasingly exploring cloud infrastructure with{" "}
              <span className="font-semibold text-blue-800">AWS</span>. I&apos;m
              also interested in{" "}
              <span className="font-semibold text-blue-800">
                performance-driven UI development
              </span>{" "}
              and interactive experiences, which has led me to experiment with
              tools like{" "}
              <span className="font-semibold text-blue-800">PixiJS</span> in
              personal projects.
            </p>

            <p>
              This portfolio highlights my personal builds as I continue growing
              toward a mid-level engineering role.
            </p>
          </div>
        </section>

        {/* Projects */}
        <section id="projects-section" className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Projects</h2>
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Project
                key={index}
                title={project.title}
                videoLink={project.videoLink}
                externalLink={project.externalLink}
                frameworks={project.frameworks}
              />
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact-section" className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Contact</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {/* Email Card */}
            <a
              href="mailto:gejohnson_15@hotmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 p-6 border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 bg-white text-blue-800 font-semibold"
            >
              <span className="text-2xl">📧</span>
              <span>Email</span>
            </a>

            {/* GitHub Card */}
            <a
              href="https://github.com/GraceJ0105"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 p-6 border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 bg-white text-blue-800 font-semibold"
            >
              <span className="text-2xl">👩‍💻</span>
              <span>GitHub</span>
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/graceeleanorjohnson/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 p-6 border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 bg-white text-blue-800 font-semibold"
            >
              <span className="text-2xl">🔗</span>
              <span>LinkedIn</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
