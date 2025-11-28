import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PageLoader from '@/components/PageLoader'
import GlobalLoader from '@/components/GlobalLoader'
import { Suspense } from 'react'
import { LoadingProvider } from '@/contexts/LoadingContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Sozaro.uz - Yangiliklar',
  description: 'Eng so\'nggi yangiliklar va ma\'lumotlar',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uz">
      <body className={inter.className}>
        <LoadingProvider>
          <GlobalLoader />
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              <Suspense fallback={<PageLoader />}>
                {children}
              </Suspense>
            </main>
            <Footer />
          </div>
        </LoadingProvider>
      </body>
    </html>
  )
}