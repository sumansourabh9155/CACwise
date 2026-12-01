import Link from "next/link";
import { ArrowRightIcon } from "../../components/icons";

export default function GuideCta() {
  return (
    <section className="rounded-[24px] bg-navy px-6 py-10 text-center sm:px-10 sm:py-12">
      <h2 className="font-display text-[28px] font-extrabold leading-[1.15] tracking-[-0.8px] text-white sm:text-[36px]">
        Want us to fix this in your account?
      </h2>
      <p className="mx-auto mt-3 max-w-[520px] text-[16px] leading-[1.6] text-navy-muted sm:text-[17px]">
        A free 20-point audit of your ads, tracking and landing page, yours to keep even if you never hire us.
      </p>
      <div className="mt-6 flex justify-center">
        <Link
          href="/book-call"
          className="btn-light inline-flex items-center justify-center gap-[9px] whitespace-nowrap rounded-[16px] px-[24px] py-[17px] text-[17px] leading-none"
        >
          Get my free audit
          <ArrowRightIcon size={18} />
        </Link>
      </div>
    </section>
  );
}
