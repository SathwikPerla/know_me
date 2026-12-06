import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center gap-6 bg-black p-8 text-center">
      <p className="text-8xl font-extrabold text-primary">404</p>
      <p className="text-foreground/70">This page hasn&apos;t been deployed yet.</p>
      <Link href="/" className="underline decoration-primary underline-offset-4 hover:text-primary">
        Back home
      </Link>
    </main>
  );
}
