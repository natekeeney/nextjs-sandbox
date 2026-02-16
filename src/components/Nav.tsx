import Image from "next/image";

export default function Nav() {
  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Image
          src="/assets/pulumi.svg"
          alt="Pulumi"
          width={110}
          height={32}
          priority
        />

        {/* Navigation */}
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          
          {/* Active Product */}
          <a
            href="#"
            className="relative text-purple-600"
          >
            Product
            <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-purple-600" />
          </a>

          {/* Other Links */}
          <a
            href="#"
            className="relative text-slate-700 transition-colors duration-200 hover:text-slate-900"
          >
            <span className="after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-slate-900 after:transition-all after:duration-300 hover:after:w-full">
              Docs
            </span>
          </a>

          <a
            href="#"
            className="relative text-slate-700 transition-colors duration-200 hover:text-slate-900"
          >
            <span className="after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-slate-900 after:transition-all after:duration-300 hover:after:w-full">
              Pricing
            </span>
          </a>

          <a
            href="#"
            className="relative text-slate-700 transition-colors duration-200 hover:text-slate-900"
          >
            <span className="after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-slate-900 after:transition-all after:duration-300 hover:after:w-full">
              Resources
            </span>
          </a>
        </nav>

        {/* CTA */}
        <a
          href="#"
          className="pulumi-ring inline-flex items-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Get Started →
        </a>
      </div>
    </header>
  );
}
