import './globals.css'
import Nav from '../components/Nav'

export const metadata = {
  title: 'IronPulse — Train Hard. Track Smart.',
  description: 'Your daily gym workout tracker. Exercise demos, set tracking, and rest timers.',
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
      </body>
    </html>
  )
}
