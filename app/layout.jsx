import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from '@/app/components/shared/Header'
import Footer from '@/app/components/shared/Footer'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: 'acceuil',
  description: 'ceci est notre page d\'acceuil',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <link rel="icon" type="image/svg+xml" href="/logo.svg" />
     <body className={`${geistSans.variable} ${geistMono.variable} antialiased`} >
        <div className="min-h-screen bg-white">
          <Header />
      
          <main className=''>
      
            {children}
          </main>
          
         <Footer />
        </div>
      </body>
    </html>
  );
}

