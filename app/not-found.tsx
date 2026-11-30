import Link from "next/link";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { AuditButton } from "./components/ui";

export default function NotFound() {
  return (
    <>
      <div className="px-4 pt-4">
        <Header active="None" />
      </div>
      <main className="mx-auto flex min-h-[60vh] max-w-[620px] flex-col items-center justify-center gap-6 px-5 py-24 text-center">
        <p className="eyebrow">404</p>
        <h1 className="h2">That page took a wrong turn</h1>
        <p className="text-[17px] leading-[26px] text-body">
          The page you’re looking for doesn’t exist. Head back home, or start with a free audit.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <AuditButton className="px-[26px] py-[17px] text-[16px] leading-none" arrow />
          <Link href="/" className="text-[15px] font-semibold text-ink underline">
            Back to home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
