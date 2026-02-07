import React from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import './styles.css'

export const metadata = {
  description: 'Star Hi Herbs - Premium Standardized Herbal Extracts and Branded Ingredients',
  title: 'Star Hi Herbs | Purity in Every Extract',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body>
        <Header />
        <div style={{ paddingTop: '80px' }}>
          <main>{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  )
}
