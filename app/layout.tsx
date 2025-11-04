import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Chinese Artifacts in European Museums',
  description: 'Documentation of Chinese cultural heritage in European museums from 19th-20th century',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
