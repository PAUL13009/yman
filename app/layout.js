import './globals.css'

export const metadata = {
  title: 'Site en construction',
  description: 'Le site web est en construction',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
