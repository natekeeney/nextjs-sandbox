import Image from "next/image";

export default function Hero() {
  return (
    <section className="py-14">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2">
        
        {/* Image - Renders First on Mobile */}
        <div className="relative order-1 lg:order-2">
          <Image
            src="/assets/pulumi-diagram-new-age-01.png"
            alt="Cloud Cost Explorer overview diagram"
            width={1400}
            height={1000}
            className="w-full scale-110"
            priority
          />
        </div>

        {/* Text Content */}
        <div className="order-2 lg:order-1">
          <h1 className="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl sm:leading-tight">
            Cloud Cost Explorer
          </h1>

          <p className="mt-3 text-lg text-purple-600 tracking-wide">
            For Modern Infrastructure Teams
          </p>

          <p className="mt-4 max-w-prose text-slate-600">
            Visualize and optimize cloud spending across AWS, Azure, and Google
            Cloud — directly within your Pulumi workflows.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {/* Primary */}
            <a
              href="#"
              className="rounded-md bg-purple-600 px-4 py-2 text-sm font-medium text-white transition duration-200 hover:bg-purple-700 hover:shadow-md hover:-translate-y-0.5"
            >
              Get Started with CCE →
            </a>

            {/* Secondary */}
            <a
              href="#"
              className="rounded-md border border-purple-200 px-4 py-2 text-sm font-medium text-slate-900 transition duration-200 hover:border-purple-400 hover:bg-purple-50"
            >
              View on GitHub
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
