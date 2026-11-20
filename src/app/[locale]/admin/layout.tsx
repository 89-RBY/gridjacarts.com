// Force dynamic rendering for admin route
export const dynamic = 'force-dynamic';

// Private area: keep it out of search results
export const metadata = {
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
