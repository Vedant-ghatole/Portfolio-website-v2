import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import SmoothScroller from '@/components/SmoothScroller';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Vedant Ghatole — Seed to Tree | Portfolio Journey',
  description: 'Explore the journey of Vedant Ghatole — Computer Engineering student, developer, and innovator. A storytelling portfolio representing life growth from seed to tree.',
  keywords: ['Vedant Ghatole', 'portfolio', 'seed to tree', 'computer engineering', 'developer', 'AI/ML', 'SVPCET', 'Nagpur', 'interactive', 'nextjs', 'framer motion'],
  authors: [{ name: 'Vedant Ghatole', url: 'https://github.com/Vedant-ghatole' }],
  openGraph: {
    title: 'Vedant Ghatole — Seed to Tree Portfolio',
    description: 'Interactive storytelling portfolio representing life growth from seed to tree.',
    url: 'https://vedantghatole.dev',
    siteName: 'Vedant Ghatole Portfolio',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vedant Ghatole — Seed to Tree Portfolio',
    description: 'Interactive storytelling portfolio representing life growth from seed to tree.',
  },
  other: {
    'theme-color': '#0f1712',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Vedant Ghatole',
  url: 'https://vedantghatole.dev',
  email: 'vedantghatole80@gmail.com',
  telephone: '+917057422325',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Umred',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'St. Vincent Pallotti College of Engineering and Technology',
  },
  jobTitle: 'Computer Engineering Student',
  knowsAbout: ['Programming', 'AI/ML', 'Web Development', 'C++', 'Python', 'Robotics'],
  sameAs: [
    'https://github.com/Vedant-ghatole',
    'https://linkedin.com/in/vedant-ghatole-130405',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-[#0f1712] text-white selection:bg-nature-500/30 selection:text-white">
        <SmoothScroller>
          {children}
        </SmoothScroller>
      </body>
    </html>
  );
}
