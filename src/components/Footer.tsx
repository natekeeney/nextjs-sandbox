import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          
          {/* Logo */}
          <Image
            src="/assets/pulumi.svg"
            alt="Pulumi"
            width={100}
            height={32}
          />

          {/* Navigation */}
          <div className="flex flex-wrap gap-6 text-sm text-slate-600">
            <a href="#" className="hover:text-slate-900">Product</a>
            <a href="#" className="hover:text-slate-900">Docs</a>
            <a href="#" className="hover:text-slate-900">Pricing</a>
            <a href="#" className="hover:text-slate-900">Resources</a>
            <a href="#" className="hover:text-slate-900">GitHub</a>
          </div>

          {/* Social Icons */}
          <div className="-ml-3 flex items-center gap-0 md:ml-0 md:gap-4 md:justify-end">
            <a href="#" className="transition-transform hover:scale-105">
              <Image
                src="/assets/logo-linkedin.svg"
                alt="LinkedIn"
                width={50}
                height={50}
                className="opacity-80 hover:opacity-100"
              />
            </a>

            <a href="#" className="transition-transform hover:scale-105">
              <Image
                src="/assets/logo-github.svg"
                alt="GitHub"
                width={50}
                height={50}
                className="opacity-80 hover:opacity-100"
              />
            </a>
          </div>

        </div>

        <div className="mt-10 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Pulumi. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
