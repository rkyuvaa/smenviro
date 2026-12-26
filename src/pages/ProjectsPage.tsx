import { Link } from "react-router-dom";
import { ArrowRight, FileText, ClipboardList } from "lucide-react";
import { PhotoSlot } from "../components/PhotoSlot";

export function ProjectsPage() {
  return (
    <div>
      <section className="bg-[#1F2421] py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#84CC16]">
            Projects &amp; Resources
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Installations, Sample Trials &amp; Technical Resources
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Documented trial methodology, sample preparation guidelines, and
            space for your verified foundry installation records.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1F2421]">
            Project Portfolio
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#424A45]">
            Replace these slots with verified plant installations, client
            approvals, and measured sand-recovery outcomes as they are
            published.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-[#DCE2DE] bg-[#F7F8F7] p-6">
              <PhotoSlot
                label="Green sand reclamation installation — Plant A"
                fileHint="images/project-1.jpg"
                className="min-h-[200px]"
              />
              <h3 className="mt-4 text-lg font-bold text-[#143D2B]">
                [Foundry / Project Title]
              </h3>
              <p className="mt-1.5 text-sm text-[#424A45]">
                [Add verified challenge, equipment/process scope, and lab
                results when ready.]
              </p>
            </div>

            <div className="rounded-lg border border-[#DCE2DE] bg-[#F7F8F7] p-6">
              <PhotoSlot
                label="Job-work sand reclamation & lab validation — Plant B"
                fileHint="images/project-2.jpg"
                className="min-h-[200px]"
              />
              <h3 className="mt-4 text-lg font-bold text-[#143D2B]">
                [Foundry / Project Title]
              </h3>
              <p className="mt-1.5 text-sm text-[#424A45]">
                [Add verified challenge, equipment/process scope, and lab
                results when ready.]
              </p>
            </div>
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
                4. Share your contact details via the technical enquiry form so
                our team can coordinate testing.
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#143D2B] hover:text-[#4D7C0F]"
            >
              Request a Sample Trial
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-lg border border-[#DCE2DE] bg-white p-6">
            <FileText className="h-6 w-6 text-[#143D2B]" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold text-[#1F2421]">
              Company Profile &amp; Lab Report Format
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#424A45]">
              Add your downloadable PDF brochure in{" "}
              <code className="font-mono text-xs">
                public/docs/sm-enviro-profile.pdf
              </code>{" "}
              to let purchase managers and plant heads download your corporate
              profile directly.
            </p>
            <div className="mt-6 rounded border border-dashed border-[#CBD2CE] bg-[#F7F8F7] p-4 text-xs text-[#525B56]">
              Downloadable Company Profile (PDF slot — ready when brochure is
              uploaded)
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
