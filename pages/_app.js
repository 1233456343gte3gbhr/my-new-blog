// In pages/_app.js
import '@/styles/globals.css';
import { Cairo } from 'next/font/google';

// Configure the font
const cairo = Cairo({
  subsets: ['arabic'],
  weight: ['400', '700'],
});

export default function App({ Component, pageProps }) {
  return (
    <main className={cairo.className}>
      <Component {...pageProps} />
    </main>
  );
}