'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path: string) => pathname === path;

  const menuItems = [
    { name: 'Inicio', path: '/' },
    { name: 'Nosotras', path: '/nosotras' },
    { name: 'Servicios', path: '/servicios' },
    { name: 'Vestidos', path: '/vestidos' },
    { name: 'Galería', path: '/galeria' },
    { name: 'Transformaciones', path: '/transformaciones' },
    { name: 'Marca', path: '/marca' },
    { name: 'Contacto', path: '/contacto' },
  ];

  const handleMenuClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 w-full bg-[#faf9f7]/98 backdrop-blur-xl z-50 border-b border-[#dcaeb0]/20 shadow-sm">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="w-20 h-20 flex items-center justify-center hover:opacity-80 transition">
            <Image
              src="/images/logos/Logo-BABI 1.png"
              alt="Babidi bu"
              width={200}
              height={50}
              className="w-full h-full object-contain"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 text-base font-semibold">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`transition duration-300 pb-2 border-b-2 ${
                  isActive(item.path)
                    ? 'text-[#dcaeb0] border-[#dcaeb0]'
                    : 'text-[#2a2724] border-transparent hover:text-[#dcaeb0] hover:border-[#dcaeb0]'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menu"
          >
            <span className={`h-0.5 w-6 bg-[#2a2724] transition duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`h-0.5 w-6 bg-[#2a2724] transition duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-6 bg-[#2a2724] transition duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </nav>
      </header>

      {/* Mobile Menu Modal */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden pt-20">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/20"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Menu Panel */}
          <div className="relative bg-white w-full shadow-2xl animate-in slide-in-from-top-2">
            <div className="max-w-7xl mx-auto px-6 py-8">
              <nav className="flex flex-col gap-6">
                {menuItems.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={handleMenuClick}
                    className={`text-lg font-medium transition duration-300 pb-4 border-b-2 ${
                      isActive(item.path)
                        ? 'text-[#dcaeb0] border-[#dcaeb0]'
                        : 'text-[#2a2724] border-[#ede8e5] hover:text-[#dcaeb0] hover:border-[#dcaeb0]'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              {/* Mobile CTA */}
              <div className="mt-8 pt-8 border-t-2 border-[#ede8e5]">
                <Link
                  href="/contacto"
                  onClick={handleMenuClick}
                  className="block w-full bg-[#dcaeb0] hover:bg-[#a67577] text-white text-center font-bold py-3 rounded-full transition duration-300"
                >
                  Agendar cita
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
