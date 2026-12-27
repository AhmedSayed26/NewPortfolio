import Link from "next/link";

export const metadata = {
  title: "Page not found — Ahmed Sayed",
};

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 px-6 text-center">
      <p className="section-label text-muted-foreground">(404)</p>
      <h1 className="text-[clamp(3rem,10vw,8rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] [font-stretch:85%]">
        Lost <em className="accent-word normal-case tracking-normal">here</em>
      </h1>
      <p className="max-w-md text-muted-foreground">
        This page doesn&apos;t exist. The work, the stack and the contact details are all on the home page.
      </p>
      <Link
        href="/"
        className="rounded-full bg-brand px-6 py-3 font-semibold text-brand-ink transition-opacity hover:opacity-90"
      >
        Back home
      </Link>
    </main>
  );
}
