import Link from 'next/link';

export default function Navbar() 
{
  return (
    <nav className="bg-white border-b border-stone-100 py-4 md:py-6 px-4 md:px-8 flex flex-col md:flex-row justify-between items-center sticky top-0 z-50">      
        <div className="flex items-center gap-3 mb-2 md:mb-0">
          <img 
            src="/images/NavbarLogo.jpg" 
            alt="Naturally of Course Logo" 
            className="h-8 w-8 md:h-10 md:w-10 object-contain" 
          />
          <span className="text-xl md:text-2xl font-serif font-bold text-emerald-900 tracking-tight">
            Naturally of Course
          </span>
        </div>
        <div className="space-x-4 md:space-x-8 text-[10px] md:text-sm font-medium text-stone-600 uppercase tracking-widest">
          <Link href="/" className="hover:text-emerald-700 transition">
            Shop
          </Link>
          <Link href="/journal" className="hover:text-emerald-700 transition">
            Botanical Rituals
          </Link>
          <Link href="/history" className="hover:text-emerald-700 transition">
            History
          </Link>
          <Link href="/faq" className="hover:text-emerald-700 transition">
            FAQ
          </Link>
          <Link href="/contact" className="hover:text-emerald-700 transition">
            Contact
          </Link>
          <Link href="/botanicals" className="hover:text-emerald-700 transition">
            Botanicals
          </Link>
        </div>
    </nav>
  );
}