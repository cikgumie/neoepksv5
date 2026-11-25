import type { Metadata, Viewport } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap"
})

export const metadata: Metadata = {
  title: "Neo ePKS — Urus lebih mudah. Bimbing lebih bermakna.",
  description:
    "Kenali Neo ePKS, sistem pengurusan kokurikulum sekolah untuk rekod kehadiran, perjumpaan, program, jawatan dan pencapaian murid serta laporan A4.",
  openGraph: {
    title: "Neo ePKS — Pengurusan Kokurikulum Sekolah",
    description:
      "Satukan urusan kokurikulum sekolah dalam satu ruang yang tersusun.",
    locale: "ms_MY",
    type: "website"
  }
}
export const viewport: Viewport = { themeColor: "#2a0f3d" }

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ms" suppressHydrationWarning className={jakarta.variable}>
      <body className="min-h-screen bg-background font-sans antialiased text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
