import { Activity, Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import Link from "next/link";
import ScrollToTop from "../ui/ScrollToTop";

export function Footer() {
  return (
    <footer className="relative bg-linear-to-br from-gray-900 via-teal-900 to-emerald-900 text-white mt-20 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-teal-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-linear-to-br from-teal-500 to-emerald-500 rounded-xl">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <div>
                <div className="text-white">UnifiedHealth</div>
                <div className="text-teal-200 text-sm">Management</div>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              Transforming healthcare delivery through integration, innovation,
              and unwavering commitment to patient well-being across our unified
              network.
            </p>
            <div className="flex gap-4">
              {["facebook", "twitter", "linkedin", "instagram"].map(
                (social) => (
                  <button
                    type="button"
                    title="Social Button"
                    key={social}
                    className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-all hover:scale-110"
                    aria-label={social}
                  >
                    <div className="w-5 h-5 bg-white/50 rounded-full" />
                  </button>
                )
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white! mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { href: "/philosophy", label: "Philosophy" },
                { href: "/companies", label: "Companies" },
                { href: "/privacy", label: "Privacy Policy" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-all hover:translate-x-2 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white! mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 text-sm">
                    info@unifiedhealth.com
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 text-sm">(555) 123-4567</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 text-sm">
                    ------
                    <br />
                    Wilmington, NC
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            &copy; 2025 UnifiedHealthManagement.com. All rights reserved.
          </p>
          <ScrollToTop />
        </div>
      </div>
    </footer>
  );
}
