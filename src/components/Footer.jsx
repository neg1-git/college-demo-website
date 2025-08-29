import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
        {/* University Info */}
        <div>
          <h2 className="text-white text-xl font-semibold">PEC University</h2>
          <p className="mt-3 text-sm">
            Shaping leaders of tomorrow with innovation, excellence, and values.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">About</a></li>
            <li><a href="#" className="hover:text-white">Admissions</a></li>
            <li><a href="#" className="hover:text-white">Campus Life</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <Mail size={18} /> <span>info@pec.edu</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} /> <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={18} /> <span>Sector 12, Chandigarh, India</span>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <a
              href="#"
              aria-label="Facebook"
              className="p-2 rounded-full bg-gray-800 hover:bg-blue-600 transition"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="p-2 rounded-full bg-gray-800 hover:bg-pink-500 transition"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="p-2 rounded-full bg-gray-800 hover:bg-blue-500 transition"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="p-2 rounded-full bg-gray-800 hover:bg-sky-400 transition"
            >
              <Twitter size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © 2025 PEC University. All rights reserved.
      </div>
    </footer>
  );
}
