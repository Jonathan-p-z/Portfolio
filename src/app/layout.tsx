// Root layout: the real <html> lives in src/app/[locale]/layout.tsx so lang matches the page
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
