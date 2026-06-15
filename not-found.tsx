import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'McBrex Lifesciences - WHO-GMP Certified Pharma Products',
  description:
    'McBrex Lifesciences - 552+ WHO-GMP certified pharmaceutical products. ISO 9001:2015 certified since 2018. PCD Pharma Franchise opportunities.',
  metadataBase: new URL('https://mcbrexlifesciences.com'),
  icons: {
    icon: '/assets/logo.jpg',
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        <link rel="stylesheet" href="/css/main.css" />
      </head>
      <body>{children}</body>
    </html>
  )
}
