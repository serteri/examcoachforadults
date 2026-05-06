import { PricingCard } from "@/components/PricingCard";
import { SectionHeader } from "@/components/SectionHeader";
import { comparisonFeatures, pricingPlans } from "@/lib/pricing";

function renderValue(value: boolean | string) {
  if (value === true) {
    return "Included";
  }

  if (value === false) {
    return "Not included";
  }

  return value;
}

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Pricing"
        title="Start with clarity, upgrade when you need deeper readiness signals."
        description="Placeholder pricing for the MVP. Plans are framed around diagnostic insight, ongoing score coaching, and exam readiness reports."
      />

      <section className="mt-10 grid gap-5 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <PricingCard key={plan.name} plan={plan} />
        ))}
      </section>

      <section className="mt-12 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-xl font-black text-slate-950">Feature comparison</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th className="px-5 py-4 font-black">Feature</th>
                <th className="px-5 py-4 font-black">Free Diagnostic</th>
                <th className="px-5 py-4 font-black">Score Coach</th>
                <th className="px-5 py-4 font-black">Exam Readiness Pro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comparisonFeatures.map((row) => (
                <tr key={row.feature}>
                  <th className="px-5 py-4 font-bold text-slate-950">{row.feature}</th>
                  <td className="px-5 py-4 text-slate-600">{renderValue(row.free)}</td>
                  <td className="px-5 py-4 text-slate-600">{renderValue(row.coach)}</td>
                  <td className="px-5 py-4 text-slate-600">{renderValue(row.pro)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
