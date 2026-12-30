import 'tailwindcss/tailwind.css'
import '../globals.css';
import { Analytics } from '@vercel/analytics/react';
import Layout from '../components/layout';
import { ArchiveBanner } from '../components/archive-banner';
import { CloseSwitch } from '../components/close-switch';
import { SodaxAnnouncement } from '../components/sodax-announcement';

function MyApp({ Component, pageProps }) {
  return (
    <main lang="en" className="font-montserrat">
      <CloseSwitch />
      <SodaxAnnouncement />
      <ArchiveBanner />
      <Layout>
        <Component {...pageProps} />
      </Layout>
      <Analytics />
    </main>
  )
}

export default MyApp