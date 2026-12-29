import { ButtonLink, RowLink, wrap } from "./_kit/kit";

export default function NotFound() {
  return (
    <section className={`${wrap} flex min-h-[60vh] flex-col items-start justify-center gap-6 py-20`}>
      <p className="font-mono-site text-[12px] uppercase">404</p>
      <h1 className="max-w-[720px] text-[46px] leading-[0.98] tracking-[-0.035em] md:text-[80px]">That page took a wrong turn</h1>
      <p className="max-w-[460px] text-[17px] leading-[1.55]">The page you’re looking for doesn’t exist. Head back home, or start with a free audit.</p>
      <ButtonLink tone="orange">Get my free audit</ButtonLink>
      <div className="w-full max-w-[460px]">
        <RowLink href="/">Back to home</RowLink>
      </div>
    </section>
  );
}
