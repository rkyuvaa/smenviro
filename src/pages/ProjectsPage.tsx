import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList, FlaskConical } from "lucide-react";
import { SandGrainComparison } from "../components/EngineeringVisuals";
import { labParameters } from "../data/foundryData";

export function ProjectsPage() {
  return (
    <div>
      <section className="bg-[#1F2421] py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#84CC16]">
            Sample Trials &amp; Resources
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Validate Reclamation Quality Before Full-Scale Commitment
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Every foundry&apos;s sand system, bentonite ratio, and core-binder
            mix is different. We begin with a representative sample trial and a
            complete laboratory report.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-bold text-[#1F2421]">
              Side-by-Side Sand Transformation
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#424A45]">
              Spent green sand enters our line coated in dead clay, carbon, and
              fines. After magnetic separation, controlled drying, mechanical
              scrubbing, and air grading, the recovered silica grains are ready
              for laboratory verification and reuse.
            </p>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded bg-[#84CC16] px-5 py-3 text-sm font-bold text-[#143D2B] hover:bg-[#95dc2b]"
              >
                Request a Sample Trial
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <SandGrainComparison />
          </div>
        </div>
      </section>

      <section className="border-t border-[#E2E6E3] bg-[#F7F8F7] py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-lg border border-[#DCE2DE] bg-white p-6">
            <ClipboardList
              className="h-6 w-6 text-[#143D2B]"
              aria-hidden="true"
            />
            <h2 className="mt-4 text-xl font-bold text-[#1F2421]">
              How to Prepare a Sample for Trial
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#424A45]">
              <li>
                1. Collect a representative spent green sand sample from your
                knock-out or surplus discharge point.
              </li>
              <li>
                2. Keep it separate from slag, floor sweepings, or unrelated
                core-shop debris.
              </li>
              <li>
                3. Note your binder system (bentonite, coal dust, or resin
                cores) and daily spent-sand tonnage.
              </li>
              <li>
                4. Share your foundry details via the technical enquiry form so
                our team can coordinate testing.
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#143D2B] hover:text-[#4D7C0F]"
            >
              Submit Trial Request
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-lg border border-[#DCE2DE] bg-white p-6">
            <FlaskConical
              className="h-6 w-6 text-[#143D2B]"
              aria-hidden="true"
            />
            <h2 className="mt-4 text-xl font-bold text-[#1F2421]">
              What Your Trial Report Covers
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#424A45]">
              {labParameters.map((item) => (
                <li key={item.parameter} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#84CC16]" />
                  <span>
                    <strong className="text-[#1F2421]">{item.parameter}:</strong>{" "}
                    {item.purpose}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
