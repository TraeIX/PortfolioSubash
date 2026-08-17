import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Writing — Subash Chaudhary',
  description:
    'Notes on design, development, systems, and things worth thinking about. An editorial journal by Subash Chaudhary.',
  openGraph: {
    title: 'Writing — Subash Chaudhary',
    description:
      'Notes on design, development, systems, and things worth thinking about.',
    type: 'website',
  },
};

export default function BlogLayout({ children }: LayoutProps<'/blog'>) {
  return <>{children}</>;
}
