import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Truck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[var(--navy-dark)] text-white/90 mt-24">
      <div className="container-x py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-md bg-[var(--safety)] text-[oklch(0.15_0.04_260)]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display font-extrabold text-white">A&amp;R Truck &amp; Trailer Repairs Ltd.</div>
              <div className="text-xs text-white/60 tracking-wider uppercase">Mobile Commercial Vehicle Repair</div>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm text-white/70 leading-relaxed">
            We bring the shop to wherever your truck is parked — yard, job site, or the
            shoulder of the highway. Get your rig back to work faster.
          </p>
        </div>

        <div>
          <div className="font-display font-bold text-white mb-3">Quick Links</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="text-white/70 hover:text-[var(--safety)]">Home</Link></li>
            <li><Link to="/services" className="text-white/70 hover:text-[var(--safety)]">Services</Link></li>
            <li><Link to="/about" className="text-white/70 hover:text-[var(--safety)]">About</Link></li>
            <li><Link to="/contact" className="text-white/70 hover:text-[var(--safety)]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-display font-bold text-white mb-3">Contact</div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone className="h-4 w-4 mt-0.5 text-[var(--safety)] shrink-0" />
              <a href="tel:+18257604242" className="hover:text-[var(--safety)]">(825) 760-4242</a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="h-4 w-4 mt-0.5 text-[var(--safety)] shrink-0" />
              <a href="mailto:arrepairsalberta@gmail.com" className="hover:text-[var(--safety)] break-all">arrepairsalberta@gmail.com</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 text-[var(--safety)] shrink-0" />
              <span className="text-white/70">Calgary, Airdrie, Okotoks,<br/>Cochrane, Chestermere & Area</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-5 flex flex-col md:flex-row gap-2 justify-between text-xs text-white/50">
          <div>© {new Date().getFullYear()} A&amp;R Truck &amp; Trailer Repairs Ltd. All rights reserved.</div>
          <div>Proudly serving Calgary & Area · Available for dispatch</div>
        </div>
      </div>
    </footer>
  );
}
