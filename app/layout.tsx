import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Alianza Justa Jurídica & Patrimonial | Firma de Abogados',
  description: 'Firma especializada en protección patrimonial, derecho civil, familia, sucesiones, administrativo, urbanístico, seguridad social y gestión de activos.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body suppressHydrationWarning className="font-sans antialiased bg-slate-50 text-slate-900 selection:bg-amber-500/20 selection:text-amber-950">
        {children}
      </body>
    </html>
  );
}
