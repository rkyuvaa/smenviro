import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { solutions } from "../data/foundryData";

export function SolutionsPage() {
  return (
    <div>
      <section className="bg-[#1F2421] py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#84CC16]">
            Solutions &amp; Services
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Foundry Sand Reclamation &amp; Quality Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            From pre-commitment sample trials and job-work reclamation to
            on-site plant guidance, our services adapt to your foundry&apos;s
            sand system and daily tonnage.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F8F7] py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {solutions.map((item, idx) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-[#DCE2DE] bg-white p-6 md:p-8"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#4D7C0F]">
                  0{idx + 1} / Service Portfolio
                </span>
                <h2 className="mt-2 text-2xl font-bold text-[#143D2B]">
                  {item.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#424A45]">
                  {item.summary}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-[#E6EAE7] pt-5 text-sm text-[#1F2421]">
                  {item.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#143D2B]"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded bg-[#84CC16] px-5 py-2.5 text-sm font-bold text-[#143D2B] hover:bg-[#95dc2b]"
                >
                  Enquire About {item.title}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
