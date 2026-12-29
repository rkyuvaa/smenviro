import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "../config/site";

export function ContactPage() {
  const [status, setStatus] = useState<{
    type: "idle" | "error" | "success";
    message: string;
  }>({ type: "idle", message: "" });

  const whatsappUrl = getWhatsAppUrl();
  const { phone, email, address } = siteConfig.contact;
  const hasDirectContact = Boolean(phone || email || address || whatsappUrl);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const foundry = String(data.get("foundry") || "").trim();
    const contactPerson = String(data.get("contactPerson") || "").trim();
    const phoneOrEmail = String(data.get("phoneOrEmail") || "").trim();

    if (!foundry || !contactPerson || !phoneOrEmail) {
      setStatus({
        type: "error",
        message:
          "Please fill in Foundry / Company name, Contact person, and Phone or Email.",
      });
      return;
    }

    setStatus({
      type: "success",
      message: `Thank you, ${contactPerson}. We have received your technical enquiry for ${foundry} and our engineering team will get in touch shortly.`,
    });
    form.reset();
  }

  return (
    <div>
      <section className="bg-[#1F2421] py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#84CC16]">
            Contact / Request a Quote
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Technical Enquiry &amp; Sample Trial Request
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Share your sand system and daily tonnage so our engineering team can
            recommend a sample trial, job-work reclamation, or plant setup.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F8F7] py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-4">
            {hasDirectContact && (
              <div className="rounded-lg border border-[#DCE2DE] bg-white p-6">
                <h2 className="text-lg font-bold text-[#143D2B]">
                  Direct Contact
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-[#1F2421]">
                  {phone && (
                    <li className="flex items-start gap-3">
                      <Phone
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#143D2B]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#525B56]">
                          Phone
                        </p>
                        <p className="font-semibold">{phone}</p>
                      </div>
                    </li>
                  )}
                  {email && (
                    <li className="flex items-start gap-3">
                      <Mail
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#143D2B]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#525B56]">
                          Email
                        </p>
                        <p className="font-semibold">{email}</p>
                      </div>
                    </li>
                  )}
                  {address && (
                    <li className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#143D2B]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#525B56]">
                          Plant Address
                        </p>
                        <p className="font-semibold">{address}</p>
                      </div>
                    </li>
                  )}
                </ul>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded bg-[#143D2B] px-4 py-3 text-sm font-bold text-white hover:bg-[#0E2B1E]"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                )}
              </div>
            )}

            <div className="rounded-lg border border-[#DCE2DE] bg-white p-6">
              <h2 className="text-lg font-bold text-[#143D2B]">
                What Happens Next
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#424A45]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#143D2B]"
                    aria-hidden="true"
                  />
                  <span>
                    Our team reviews your sand system and daily tonnage.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#143D2B]"
                    aria-hidden="true"
                  />
                  <span>
                    We coordinate a representative sample trial if needed.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#143D2B]"
                    aria-hidden="true"
                  />
                  <span>
                    You receive lab test metrics and a tailored service quote.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-[#DCE2DE] border-t-4 border-t-[#143D2B] bg-white p-6 sm:p-8"
            >
              <h2 className="text-xl font-bold text-[#1F2421]">
                Technical Enquiry Form
              </h2>
              <p className="mt-1 text-sm text-[#525B56]">
                Fields marked with * are required.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="foundry"
                    className="block text-sm font-semibold text-[#1F2421]"
                  >
                    Foundry / Company Name *
                  </label>
                  <input
                    id="foundry"
                    name="foundry"
                    type="text"
                    required
                    className="mt-1.5 w-full rounded border border-[#CBD2CE] bg-[#F7F8F7] px-3.5 py-2.5 text-sm text-[#1F2421]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contactPerson"
                    className="block text-sm font-semibold text-[#1F2421]"
                  >
                    Contact Person *
                  </label>
                  <input
                    id="contactPerson"
                    name="contactPerson"
                    type="text"
                    required
                    className="mt-1.5 w-full rounded border border-[#CBD2CE] bg-[#F7F8F7] px-3.5 py-2.5 text-sm text-[#1F2421]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phoneOrEmail"
                    className="block text-sm font-semibold text-[#1F2421]"
                  >
                    Phone or Email *
                  </label>
                  <input
                    id="phoneOrEmail"
                    name="phoneOrEmail"
                    type="text"
                    required
                    className="mt-1.5 w-full rounded border border-[#CBD2CE] bg-[#F7F8F7] px-3.5 py-2.5 text-sm text-[#1F2421]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sandSystem"
                    className="block text-sm font-semibold text-[#1F2421]"
                  >
                    Current Sand System
                  </label>
                  <select
                    id="sandSystem"
                    name="sandSystem"
                    className="mt-1.5 w-full rounded border border-[#CBD2CE] bg-[#F7F8F7] px-3.5 py-2.5 text-sm text-[#1F2421]"
                  >
                    <option value="Green sand">Green sand</option>
                    <option value="Green sand + resin cores">
                      Green sand + resin cores
                    </option>
                    <option value="Resin-bonded / No-bake">
                      Resin-bonded / No-bake
                    </option>
                    <option value="Mixed / Other">Mixed / Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="dailyQuantity"
                    className="block text-sm font-semibold text-[#1F2421]"
                  >
                    Approximate Sand Quantity per Day (TPD)
                  </label>
                  <input
                    id="dailyQuantity"
                    name="dailyQuantity"
                    type="text"
                    placeholder="e.g. 10 TPD"
                    className="mt-1.5 w-full rounded border border-[#CBD2CE] bg-[#F7F8F7] px-3.5 py-2.5 text-sm text-[#1F2421]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reclamationMethod"
                    className="block text-sm font-semibold text-[#1F2421]"
                  >
                    Current Reclamation Method
                  </label>
                  <select
                    id="reclamationMethod"
                    name="reclamationMethod"
                    className="mt-1.5 w-full rounded border border-[#CBD2CE] bg-[#F7F8F7] px-3.5 py-2.5 text-sm text-[#1F2421]"
                  >
                    <option value="None / Direct disposal">
                      None / Direct disposal
                    </option>
                    <option value="Basic screening only">
                      Basic screening only
                    </option>
                    <option value="Mechanical scrubbing">
                      Mechanical scrubbing
                    </option>
                    <option value="Thermal / Combined">
                      Thermal / Combined
                    </option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="requiredService"
                    className="block text-sm font-semibold text-[#1F2421]"
                  >
                    Required Service
                  </label>
                  <select
                    id="requiredService"
                    name="requiredService"
                    className="mt-1.5 w-full rounded border border-[#CBD2CE] bg-[#F7F8F7] px-3.5 py-2.5 text-sm text-[#1F2421]"
                  >
                    <option value="Sample trial">
                      Sample trial &amp; lab report
                    </option>
                    <option value="Job-work reclamation">
                      Job-work reclamation
                    </option>
                    <option value="Reclaimed sand supply">
                      Reclaimed sand supply
                    </option>
                    <option value="Plant guidance">
                      Reclamation plant guidance / setup
                    </option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="notes"
                    className="block text-sm font-semibold text-[#1F2421]"
                  >
                    Additional Technical Notes
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    className="mt-1.5 w-full rounded border border-[#CBD2CE] bg-[#F7F8F7] px-3.5 py-2.5 text-sm text-[#1F2421]"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="rounded bg-[#84CC16] px-6 py-3 text-sm font-bold text-[#143D2B] transition-colors hover:bg-[#95dc2b]"
                >
                  Submit Technical Enquiry
                </button>
                {status.type !== "idle" && (
                  <p
                    role="status"
                    className={`text-sm font-semibold ${
                      status.type === "error"
                        ? "text-red-700"
                        : "text-[#143D2B]"
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
