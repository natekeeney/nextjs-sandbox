import Image from "next/image";

const features = [
  {
    title: "Environment Insights",
    description:
      "Gain visibility into your infrastructure footprint across environments.",
    image: "/assets/Pulumi-card-texture-01.png",
    icon: "/assets/bulb.svg",
  },
  {
    title: "Cost Breakdown",
    description:
      "Understand spending distribution across providers and services.",
    image: "/assets/Pulumi-card-texture-02.png",
    icon: "/assets/pie-chart-outline.svg",
  },
  {
    title: "Budget Guardrails",
    description:
      "Set intelligent thresholds and protect against unexpected overages.",
    image: "/assets/Pulumi-card-texture-03.png",
    icon: "/assets/shield-checkmark-outline.svg",
  },
];

export default function FeatureCards() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight">
            Explore Cost Insights
          </h2>
          <p className="mt-2 text-purple-600 tracking-wide">
            Understand where your cloud spend goes.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl p-2"
            >
              {/* Texture Block - Doubled Height */}
              <div className="relative h-88 overflow-hidden rounded-2xl">
                <Image
                  src={feature.image}
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>

              {/* Info Section */}
              <div className="mt-4 flex gap-4 px-4 pb-6">
                {/* Left Column */}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {feature.description}
                  </p>
                </div>

                {/* Right Icon Column */}
                <div className="flex w-[50px] items-start justify-center pt-1">
                  <Image
                    src={feature.icon}
                    alt={feature.title}
                    width={40}
                    height={40}
                    className="opacity-70"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
