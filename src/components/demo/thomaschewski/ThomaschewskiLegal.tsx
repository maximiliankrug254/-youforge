import Link from "next/link";

export function ThomaschewskiLegal({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="tc-header" data-tc-nav>
        <div className="tc-wrap tc-header-inner">
          <Link className="inline-flex bg-white px-2 py-1" href="/demo/thomaschewski">
            <img
              src="/demo/thomaschewski/logo.png"
              alt="Thomaschewski Tiefbau"
              width={1400}
              height={478}
              className="h-10 w-auto"
            />
          </Link>
        </div>
      </header>
      <main className="tc-wrap tc-legal">
        <h1>{title}</h1>
        {children}
      </main>
    </>
  );
}
