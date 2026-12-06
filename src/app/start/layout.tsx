import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book a Strategy Call',
  description: 'Book a free call with NorthFlow. Tell us about your website, app or AI project and get a written scope and a fixed quote.',
  alternates: { canonical: '/start' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
