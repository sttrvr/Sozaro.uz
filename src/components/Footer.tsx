import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-primary mb-4">Sozaro.uz</h3>
            <p className="text-gray-300 mb-4">
              O'zbekistonning eng ishonchli yangiliklar portali. Biz sizga eng so'nggi va muhim yangiliklarni taqdim etamiz.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">Facebook</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
              <a href="https://telegram.org" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">Telegram</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Tezkor havolalar</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Bosh sahifa</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">Biz haqimizda</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Aloqa</Link></li>
              <li><Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">Maxfiylik siyosati</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kategoriyalar</h4>
            <ul className="space-y-2">
              <li><Link href="/mahalliy" className="text-gray-400 hover:text-white transition-colors">Mahalliy</Link></li>
              <li><Link href="/texnologiya" className="text-gray-400 hover:text-white transition-colors">Texnologiya</Link></li>
              <li><Link href="/sport" className="text-gray-400 hover:text-white transition-colors">Sport</Link></li>
              <li><Link href="/iqtisodiyot" className="text-gray-400 hover:text-white transition-colors">Iqtisodiyot</Link></li>
              <li><Link href="/madaniyat" className="text-gray-400 hover:text-white transition-colors">Madaniyat</Link></li>
              <li><Link href="/talim" className="text-gray-400 hover:text-white transition-colors">Ta'lim</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {currentYear} Sozaro.uz. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </footer>
  );
}