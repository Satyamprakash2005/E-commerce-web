import './globals.css'
import Header from '../components/Header'

export const metadata = {
  title: 'NextJS E-commerce Assignment',
  description: 'Demo project for assignment'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
