/**
 * Top bar with the screen title. The search and notification buttons from the
 * design are added when those features exist (no buttons that do nothing).
 */
export function TopBar({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-10 flex min-h-14 items-center border-b border-line bg-ivory px-4">
      <h1 className="text-heading font-semibold">{title}</h1>
    </header>
  );
}
