// Force dynamic rendering for partner route
export const dynamic = 'force-dynamic';

// Private area: keep it out of search results
export const metadata = {
  robots: { index: false, follow: false },
};

export default function PartnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
