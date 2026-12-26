import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PhotoSlot } from "../components/PhotoSlot";
import { labParameters, processSteps } from "../data/foundryData";

export function ProcessPage() {
  return (
    <div>
      <section className="bg-[#1F2421] py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#84CC16]">
            Technology &amp; Process
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            How We Reclaim Spent Green Sand
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            An eight-stage mechanical and thermal-assisted process designed to
            remove dead clay, carbon, and fines while preserving the underlying
            silica grain.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ol className="space-y-4">
                {processSteps.map((step) => (
                  <li
                    key={step.step}
                    className="flex gap-5 rounded-lg border border-[#DCE2DE] bg-[#F7F8F7] p-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#143D2B] text-sm font-extrabold text-[#84CC16]">
                      {step.step}
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-[#1F2421]">
                        {step.title}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-[#424A45]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <PhotoSlot
                label="Reclamation plant scrubbing & air classification line"
                fileHint="images/process-line.jpg"
                className="min-h-[280px]"
              />
              <div className="rounded-lg border border-[#DCE2DE] bg-[#143D2B] p-6 text-white">
                <h3 className="text-lg font-bold text-white">
                  Request a Sample Trial
                </h3>
                <p className="mt-2 text-sm text-white/80">
                  Send us a spent sand sample from your moulding line and
                  evaluate the reclaimed output and lab report firsthand.
                </p>
                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-2 rounded bg-[#84CC16] px-4 py-2.5 text-sm font-bold text-[#143D2B]"
                >
                  Schedule Sample Trial
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E2E6E3] bg-[#F7F8F7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2421]">
            Laboratory Testing Parameters
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#424A45]">
            Every reclaimed lot is checked against these six parameters prior to
            dispatch.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {labParameters.map((item) => (
              <div
                key={item.parameter}
                className="rounded-lg border border-[#DCE2DE] bg-white p-5"
              >
                <h3 className="text-base font-bold text-[#143D2B]">
                  {item.parameter}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#1F2421]">
                  {item.purpose}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#424A45]">
                  {item.operationalImpact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
