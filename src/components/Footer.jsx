import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";
import {
  FiMail,
  FiArrowUp,
} from "react-icons/fi";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

        {/* Top Section */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">

          {/* About */}
          <div className="max-w-md">
            <h2 className="text-2xl font-bold text-white">
              Nafis Rashdi
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Frontend Developer passionate about building modern,
              responsive and user-friendly web applications.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://github.com/nafis17032005"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-slate-800 p-2.5 transition hover:border-indigo-500 hover:bg-slate-900 hover:text-white"
                aria-label="GitHub"
              >
                <FaGithub size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/nafis-rashdi-a5269933a/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-slate-800 p-2.5 transition hover:border-indigo-500 hover:bg-slate-900 hover:text-white"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn size={19} />
              </a>

              <a
                href="mailto:nafisrashdi10@gmail.com"
                className="rounded-lg border border-slate-800 p-2.5 transition hover:border-indigo-500 hover:bg-slate-900 hover:text-white"
                aria-label="Email"
              >
                <FiMail size={19} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white">
              Quick Links
            </h3>

            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="#home"
                  className="transition hover:text-indigo-400"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="transition hover:text-indigo-400"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#projects"
                  className="transition hover:text-indigo-400"
                >
                  Projects
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="transition hover:text-indigo-400"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Back To Top */}
          <div>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 rounded-xl border border-slate-800 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-indigo-500 hover:bg-slate-900 hover:text-white"
            >
              Back to top
              <FiArrowUp size={17} />
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} Nafis Rashdi. All rights reserved.
          </p>

          <p className="text-slate-500">
            Built with React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;