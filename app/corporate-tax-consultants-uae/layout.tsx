import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Corporate Tax Consultants in UAE & Dubai | Marifah Tax',
  description: 'Corporate Tax consultants in Dubai and across the UAE: registration from AED 499, return filing, Small Business Relief and free zone reviews. Free consultation.',
  alternates: { canonical: '/corporate-tax-consultants-uae' },
  openGraph: { url: '/corporate-tax-consultants-uae' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
