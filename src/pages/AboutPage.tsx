import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PhotoSlot } from "../components/PhotoSlot";
import { businessModels } from "../data/foundryData";

export function AboutPage() {
  return (
    <div>
      <section className="bg-[#1F2421] py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#84CC16]">
            About SM Enviro Solution
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Industrial Green Sand Reclamation &amp; Foundry Resource Recovery
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            SM Enviro Solution works with foundry owners, plant heads, purchase
            managers, and sand lab teams to turn spent green moulding sand into
            clean, reusable silica sand.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-bold text-[#1F2421]">
              Practical engineering built around foundry operations
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#424A45]">
              Instead of treating spent green sand as unavoidable landfill
              waste, we strip dead bentonite clay, coal dust residue, and fines
              through controlled drying, mechanical scrubbing, air grading, and
              thermal treatment where needed.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#1F2421]">
              {[
                "Less fresh silica sand to procure and transport",
                "Less spent sand to store, haul, and dispose of",
                "Lower demand for freshly mined silica sand",
                "Verifiable lab quality before reclaimed sand returns to moulds",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#143D2B]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <PhotoSlot
              label="SM Enviro Solution plant facility and operations team"
              fileHint="images/about-plant.jpg"
              className="min-h-[280px]"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-[#E2E6E3] bg-[#F7F8F7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2421]">
            How We Can Work With Your Foundry
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {businessModels.map((model) => (
              <div
                key={model.title}
                className="rounded-lg border border-[#DCE2DE] bg-white p-6"
              >
                <h3 className="text-lg font-bold text-[#143D2B]">
                  {model.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#424A45]">
                  {model.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded bg-[#143D2B] px-6 py-3 text-sm font-bold text-white hover:bg-[#0E2B1E]"
            >
              Start with a Sample Trial
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
