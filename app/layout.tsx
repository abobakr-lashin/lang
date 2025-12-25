// app/layout.tsx
import "@/app/globals.css"

export const metadata = {
  title: "Zia Vision",
  description: "Creative digital studio",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html  suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}