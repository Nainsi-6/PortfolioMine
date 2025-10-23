import type React from "react"
import type { Metadata } from "next"
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const geistSans = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Nainsi Gupta - Full Stack Developer",
  description:
    "Portfolio of Nainsi Gupta - Computer Science Student & Full Stack Developer specializing in React.js, Node.js, and MongoDB",
  keywords: "Nainsi Gupta, Full Stack Developer, React.js, Node.js, MongoDB, Portfolio, Computer Science",
  authors: [{ name: "Nainsi Gupta" }],
  openGraph: {
    title: "Nainsi Gupta - Full Stack Developer",
    description: "Portfolio showcasing projects in React.js, Node.js, and MongoDB",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased dark`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
