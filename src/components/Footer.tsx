import { Link } from "react-router-dom";
import { ArrowRight, Mail, MapPin, Phone, MessageSquare } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "../config/site";

export function Footer() {
  const whatsappUrl = getWhatsAppUrl();
  const { phone, email, address } = siteConfig.contact;
  const hasDirectContact = Boolean(phone || email || address);

  return (
    <footer className="border-t border-white/10 bg-[#1F2421] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5 text-lg font-bold">
              <span className="flex h-7 w-7 items-center justify-center rounded bg-[#143D2B] ring-1 ring-[#84CC16]/60">
                <span className="h-2 w-2 rounded-xs bg-[#84CC16]" />
              </span>
              <span>{siteConfig.companyName}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Industrial environmental engineering and green sand reclamation
              specialist for foundries.
            </p>
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded border border-[#84CC16]/60 px-3.5 py-2 text-xs font-semibold text-[#84CC16] hover:bg-[#143D2B]"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            ) : (
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-2 rounded border border-white/25 px-3.5 py-2 text-xs font-semibold text-white/90 hover:border-[#84CC16] hover:text-[#84CC16]"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Request Technical Consultation
              </Link>
            )}
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#84CC16]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-white">
                  Technology &amp; Process
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white">
                  Sample Trials &amp; Resources
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#84CC16]">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/solutions" className="hover:text-white">
                  Green Sand Reclamation
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-white">
                  Foundry Waste Processing
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-white">
                  Sand Quality Testing
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-white">
                  Reclamation Plant Solutions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#84CC16]">
              {hasDirectContact ? "Contact" : "Enquiries"}
            </h3>
            {hasDirectContact ? (
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                {phone && (
                  <li className="flex items-start gap-2.5">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#84CC16]"
                      aria-hidden="true"
                    />
                    <span>{phone}</span>
                  </li>
                )}
                {email && (
                  <li className="flex items-start gap-2.5">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#84CC16]"
                      aria-hidden="true"
                    />
                    <span>{email}</span>
                  </li>
                )}
                {address && (
                  <li className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#84CC16]"
                      aria-hidden="true"
                    />
                    <span>{address}</span>
                  </li>
                )}
              </ul>
            ) : (
              <div className="mt-4 space-y-3 text-sm text-white/80">
                <p>
                  Submit your sand system details to request a sample trial or
                  technical quote.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#84CC16] hover:underline"
                >
                  Open Enquiry Form
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.companyName}. All
            rights reserved.
          </p>
          <p>Green sand reclamation &amp; foundry resource recovery.</p>
        </div>
      </div>
    </footer>
  );
}
