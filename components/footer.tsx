export function Footer() {
  return (
    <footer id="contact" className="border-t border-cyan-500/10 bg-black">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
          {/* Column 1 - Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="text-2xl font-bold tracking-wider text-cyan-400 mb-4">
              VOC<span className="text-white">A</span>FY
            </div>
            <p className="text-sm text-gray-400 mb-2">Try it out now!</p>
            <a
              href="https://app.vocafy.ch/"
              className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Launch App →
            </a>
          </div>

          {/* Column 2 - About */}
          <div>
            <h3 className="text-white font-semibold mb-4">ABOUT</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://app.vocafy.ch/about"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Vocafy
                </a>
              </li>
              <li>
                <a
                  href="https://app.vocafy.ch/programming"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Programming
                </a>
              </li>
              <li>
                <a
                  href="https://app.vocafy.ch/contact"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Learning Modes */}
          <div>
            <h3 className="text-white font-semibold mb-4">Learning Modes</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://app.vocafy.ch/study"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Studying
                </a>
              </li>
              <li>
                <a
                  href="https://app.vocafy.ch/test"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Testing
                </a>
              </li>
              <li>
                <a
                  href="https://app.vocafy.ch/matching"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Matching
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://app.vocafy.ch/terms"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="https://app.vocafy.ch/terms"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href="https://app.vocafy.ch/impressum"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  Impressum
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5 - Language */}
          <div>
            <h3 className="text-white font-semibold mb-4">Language</h3>
            <select className="bg-gray-900/50 border border-cyan-500/20 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500/50">
              <option>English</option>
            </select>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-cyan-500/10 text-center text-sm text-gray-500">
          © Vocafy 2025 All Rights Reserved
        </div>
      </div>
    </footer>
  )
}
