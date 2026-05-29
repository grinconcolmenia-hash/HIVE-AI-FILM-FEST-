import type { Metadata } from 'next';
import { VT323, Tilt_Neon, Poppins } from 'next/font/google';
import { Spotlight } from '@/components/hive/Spotlight';
import './globals.css';

const vt323 = VT323({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-vt323',
  display: 'swap',
});

const tiltNeon = Tilt_Neon({
  subsets: ['latin'],
  variable: '--font-tilt-neon',
  display: 'swap',
});

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hiveaifilmfest.co'),
  title: 'HIVE AI FILM FEST',
  description: 'Cine de autor en la era de la IA. Festival colombiano de cortometrajes generados con inteligencia artificial.',
  openGraph: {
    title: 'HIVE AI FILM FEST',
    description: 'Cine de autor en la era de la IA.',
    type: 'website',
    locale: 'es_CO',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${vt323.variable} ${tiltNeon.variable} ${poppins.variable}`}>
      <body>
        <Spotlight />
        {children}
      </body>
    </html>
  );
}
