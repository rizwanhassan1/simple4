import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Simple Website',
  description: 'Next.js 15 + Tailwind CSS website',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="bg-blue-600 text-white p-4">
          <nav className="container mx-auto flex justify-between">
            <h1 className="text-lg font-bold">My Website Rizwan Hassan</h1>
            <div className="space-x-4">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </nav>
        </header>

        <main className="container mx-auto p-4">
          {children}
        </main>

        <footer className="bg-gray-200 text-center p-4 mt-8">
          &copy; 2025 My Website Rizwan Hassan
        </footer>
      </body>
    </html>
  )
}
