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
          <Link className="tc-back" href="/demo/thomaschewski">
            Thomaschewski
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
