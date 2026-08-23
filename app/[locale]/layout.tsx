import type { Metadata } from 'next'
import { Inter, Space_Grotesk, Corben, Manrope } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { locales } from '@/i18n'
import { unlistedIds } from '@/lib/projects'
import '../globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' })
// Biocomercio's own typefaces, loaded so its type specimen shows the real thing
// rather than a screenshot of it.
const corben = Corben({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-corben' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })

export const metadata: Metadata = {
  title: 'Abraham Pérez — Web Developer & UX/UI Designer',
  description: 'Multidisciplinary Web Developer and UX/UI Designer based in Alicante, Spain.',
  icons: { icon: '/favicon.png' },
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  if (!locales.includes(locale as any)) notFound()
  const messages = await getMessages()

  // next-intl ships the whole message tree to the browser on every page. Section
  // copy is resolved on the server and passed down as props, so it never needs to
  // travel — and unlisted work must not appear in anyone's view-source.
  const { project_sections: _sections, ...rest } = messages as Record<string, unknown>
  const projectContent = { ...((rest.project_content as Record<string, string>) ?? {}) }
  for (const id of unlistedIds) delete projectContent[id]
  const clientMessages = { ...rest, project_content: projectContent }

  return (
    <html lang={locale} className={`${inter.variable} ${spaceGrotesk.variable} ${corben.variable} ${manrope.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-W2XQ9ZZV');`,
          }}
        />
      </head>
      <body className="bg-bg text-text antialiased">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W2XQ9ZZV"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <NextIntlClientProvider messages={clientMessages}>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
