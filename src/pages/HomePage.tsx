import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Filter,
  Flame,
  FlaskConical,
  Magnet,
  RefreshCw,
  ShieldCheck,
  Thermometer,
  Truck,
  Wind,
} from "lucide-react";
import { PhotoSlot } from "../components/PhotoSlot";
import { Reveal } from "../components/Reveal";
import {
  industriesServed,
  labParameters,
  processSteps,
  solutions,
  type ProcessStep,
} from "../data/foundryData";

const iconMap: Record<ProcessStep["iconName"], typeof Truck> = {
  Truck,
  Magnet,
  Filter,
  Thermometer,
  RefreshCw,
  Wind,
  Flame,
  FlaskConical,
};

export function HomePage() {
  return (
    <div>
      {/* Section 01 — Hero */}
      <section className="relative overflow-hidden bg-[#1F2421] text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 78% 25%, #143D2B 0%, transparent 55%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-block rounded border border-[#84CC16]/40 bg-[#143D2B] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#84CC16]">
              Industrial Green Sand Reclamation
            </span>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              Turning Foundry Waste Into Valuable Resources.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              SM Enviro Solution reclaims spent green moulding sand—stripping dead
              bentonite clay, carbon, and fines so clean silica grains return to
              your foundry with verified laboratory quality.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 rounded bg-[#84CC16] px-6 py-3.5 text-sm font-bold text-[#143D2B] transition-colors hover:bg-[#95dc2b]"
              >
                Explore Our Solutions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#84CC16] hover:text-[#84CC16]"
              >
                Request a Technical Consultation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <PhotoSlot
              dark
              label="Full-width green sand reclamation plant & foundry machinery"
              fileHint="images/hero-plant.jpg"
              className="min-h-[300px] lg:min-h-[360px]"
            />
          </div>
        </div>
      </section>

      {/* Section 02 — The Problem We Solve */}
      <section className="border-b border-[#E2E6E3] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4D7C0F]">
                The Industrial Challenge
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1F2421] sm:text-3xl">
                Why usable silica sand ends up as foundry waste
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#424A45]">
                Green sand circulates through your moulding line repeatedly, but
                pouring heat burns active bentonite into a dead clay coating
                around each grain while fines and ash accumulate. When surplus
                sand is discarded, foundries lose valuable silica.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-[#1F2421]">
                {[
                  "Rising fresh silica sand procurement costs",
                  "Increasing spent foundry sand storage and yard congestion",
                  "Growing hauling, disposal, and landfill expenses",
                  "Stricter environmental compliance and waste-handling pressure",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#143D2B]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg border border-[#DCE2DE] bg-[#F7F8F7] p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#143D2B]">
                  Sand Transformation
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded border border-[#2E3531]/20 bg-[#1F2421] p-4 text-white">
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      Input
                    </span>
                    <h3 className="mt-1 text-base font-bold text-white">
                      Spent Green Sand
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                      Coated with dead clay, carbon residue, fines, and tramp
                      metallic spills.
                    </p>
                  </div>
                  <div className="rounded border border-[#143D2B]/25 bg-[#143D2B] p-4 text-white">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#84CC16]">
                      Output
                    </span>
                    <h3 className="mt-1 text-base font-bold text-white">
                      Reclaimed Silica Sand
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                      Clean, graded silica grains verified in the lab for
                      moulding and core reuse.
                    </p>
                  </div>
                </div>
                <PhotoSlot
                  label="Used black green sand vs. clean reclaimed silica sand side by side"
                  fileHint="images/sand-comparison.jpg"
                  className="mt-4 min-h-[180px]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 03 — Our Solutions */}
      <section className="bg-[#F7F8F7] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#4D7C0F]">
                  Solutions &amp; Services
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1F2421] sm:text-3xl">
                  Structured Green Sand &amp; Foundry Solutions
                </h2>
              </div>
              <Link
                to="/solutions"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#143D2B] hover:text-[#4D7C0F]"
              >
                View full service portfolio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {solutions.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-lg border border-[#DCE2DE] bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div>
                    <h3 className="text-xl font-bold text-[#143D2B]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#424A45]">
                      {item.summary}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-[#E6EAE7] pt-4 text-sm text-[#1F2421]">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#84CC16]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6">
                    <Link
                      to="/solutions"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#143D2B] hover:text-[#4D7C0F]"
                    >
                      Learn more
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 04 — Our Process */}
      <section className="border-y border-[#E2E6E3] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4D7C0F]">
                  Engineering Process
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1F2421] sm:text-3xl">
                  Eight-Stage Green Sand Reclamation Flow
                </h2>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <Link
                  to="/process"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#143D2B] hover:text-[#4D7C0F]"
                >
                  Explore technology &amp; equipment
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step) => {
                const Icon = iconMap[step.iconName];
                return (
                  <div
                    key={step.step}
                    className="rounded-lg border border-[#DCE2DE] bg-[#F7F8F7] p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold tracking-wider text-[#4D7C0F]">
                        STEP {step.step}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded bg-[#143D2B] text-[#84CC16]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#1F2421]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#424A45]">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 05 — Quality & Testing */}
      <section className="bg-[#F7F8F7] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4D7C0F]">
                Quality Control
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1F2421] sm:text-3xl">
                Checked before it goes back to your moulds
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#424A45]">
                Every reclaimed lot is tested in our sand laboratory so your
                foundry team has clear, verifiable data before pouring.
              </p>
              <PhotoSlot
                label="Sand testing laboratory (AFS sieve shaker, methylene blue & LOI)"
                fileHint="images/sand-lab.jpg"
                className="mt-6 min-h-[220px]"
              />
            </div>

            <div className="lg:col-span-8">
              <div className="overflow-x-auto rounded-lg border border-[#DCE2DE] bg-white">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b-2 border-[#143D2B] bg-[#143D2B] text-white">
                      <th className="px-5 py-3.5 font-bold">Parameter</th>
                      <th className="px-5 py-3.5 font-bold">What It Tells You</th>
                      <th className="px-5 py-3.5 font-bold">Foundry Impact</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6EAE7]">
                    {labParameters.map((row) => (
                      <tr key={row.parameter} className="hover:bg-[#F7F8F7]">
                        <th className="px-5 py-4 font-semibold text-[#1F2421]">
                          {row.parameter}
                        </th>
                        <td className="px-5 py-4 text-[#424A45]">
                          {row.purpose}
                        </td>
                        <td className="px-5 py-4 text-[#424A45]">
                          {row.operationalImpact}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 06 — Industries Served */}
      <section className="border-t border-[#E2E6E3] bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-wider text-[#4D7C0F]">
              Industries Served
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1F2421] sm:text-3xl">
              Built for Commercial &amp; Captive Foundries
            </h2>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {industriesServed.map((ind) => (
                <div
                  key={ind.name}
                  className="rounded-lg border border-[#DCE2DE] bg-[#F7F8F7] p-5"
                >
                  <Factory
                    className="h-6 w-6 text-[#143D2B]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 text-base font-bold text-[#1F2421]">
                    {ind.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#424A45]">
                    {ind.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 07 — Project Portfolio */}
      <section className="border-t border-[#E2E6E3] bg-[#F7F8F7] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4D7C0F]">
                Projects &amp; Trials
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1F2421] sm:text-3xl">
                Proven Through Sample Trials Before Full Commitment
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#424A45]">
                Results depend on your sand system, bentonite ratio, and core
                binders. That is why every engagement begins with a representative
                sample trial and a documented lab comparison.
              </p>
              <div className="mt-6 flex items-center gap-3 rounded border border-[#DCE2DE] bg-white p-4">
                <ShieldCheck
                  className="h-6 w-6 shrink-0 text-[#143D2B]"
                  aria-hidden="true"
                />
                <p className="text-sm text-[#1F2421]">
                  Add verified plant installation photos and customer trial
                  summaries on the{" "}
                  <Link
                    to="/projects"
                    className="font-semibold text-[#143D2B] underline"
                  >
                    Projects &amp; Resources
                  </Link>{" "}
                  page.
                </p>
              </div>
            </div>
            <div className="lg:col-span-6">
              <PhotoSlot
                label="Completed reclamation plant installation or foundry trial batch"
                fileHint="images/project-installation.jpg"
                className="min-h-[240px]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 08 — Final Conversion */}
      <section className="bg-[#143D2B] py-16 text-white md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Let&apos;s Make Your Foundry More Resource Efficient.
            </h2>
            <p className="mt-3 text-base text-white/80">
              Send us a spent sand sample for laboratory evaluation or schedule a
              technical consultation with our team.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded bg-[#84CC16] px-6 py-3.5 text-sm font-bold text-[#143D2B] transition-colors hover:bg-[#95dc2b]"
            >
              Request Sample Trial / Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
