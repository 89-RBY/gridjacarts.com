// Force dynamic rendering for login route
export const dynamic = 'force-dynamic';

// Private area: keep it out of search results
export const metadata = {
  robots: { index: false, follow: false },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
