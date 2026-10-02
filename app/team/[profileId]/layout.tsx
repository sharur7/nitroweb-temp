export default function TeamProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Standalone layout — no header/footer, just the card
  return <>{children}</>;
}
