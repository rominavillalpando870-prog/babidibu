import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#2a2724] to-[#1a1714] text-[#faf9f7]">
      {/* Contenido Principal */}
      <div className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            {/* Marca */}
            <div>
              <h3 className="font-black text-xl text-[#dcaeb0] mb-6">BABIDIBU</h3>
              <p className="text-white/80 leading-relaxed mb-4 font-semibold text-lg">
                Vestimos Momentos
              </p>
              <p className="text-[#c9a581] leading-relaxed mb-4 text-sm">
                Creamos experiencias de belleza, imagen y estilo para que disfrutes cada momento importante de tu vida.
              </p>
            </div>

            {/* Navegación */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Explora</h4>
              <ul className="space-y-3 text-[#ede8e5]">
                <li>
                  <Link href="/nosotras" className="hover:text-[#dcaeb0] transition">
                    Nosotras
                  </Link>
                </li>
                <li>
                  <Link href="/servicios" className="hover:text-[#dcaeb0] transition">
                    Servicios
                  </Link>
                </li>
                <li>
                  <Link href="/vestidos" className="hover:text-[#dcaeb0] transition">
                    Vestidos
                  </Link>
                </li>
                <li>
                  <Link href="/galeria" className="hover:text-[#dcaeb0] transition">
                    Galería
                  </Link>
                </li>
                <li>
                  <Link href="/marca" className="hover:text-[#dcaeb0] transition">
                    Marca
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contacto */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Contacto</h4>
              <ul className="space-y-3 text-[#ede8e5]">
                <li>
                  <a href="https://wa.me/555641316934" className="hover:text-[#dcaeb0] transition">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/babidibu.mex"
                    className="hover:text-[#dcaeb0] transition"
                  >
                    Instagram
                  </a>
                </li>
                <li className="text-sm">
                  <p className="text-[#c9a581]">CDMX, México</p>
                </li>
              </ul>
            </div>

            {/* Brand */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Marca</h4>
              <div className="space-y-2 text-sm text-[#ede8e5]">
                <p>
                  <span className="text-[#dcaeb0] font-bold">Color:</span> Rosa Palo
                </p>
                <p>
                  <span className="text-[#dcaeb0] font-bold">Tipografía:</span> Avenir
                </p>
                <p>
                  <span className="text-[#dcaeb0] font-bold">Valores:</span>
                </p>
                <p className="text-xs leading-relaxed">
                  Elegancia, Glamour, Feminidad, Transformación, Confianza, Autenticidad
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-[#8b7f78]/20 pt-8"></div>

          {/* Footer Bottom */}
          <div className="text-center">
            <p className="text-[#c9a581] mb-2 font-medium">
              © 2025 Babidi bu. Todos los derechos reservados.
            </p>
            <p className="text-[#ede8e5] text-sm">
              Diseñado con elegancia y amor para tu transformación
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
