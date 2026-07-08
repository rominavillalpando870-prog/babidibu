'use client';

import Image from 'next/image';

export default function Sabrina() {
  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Hero */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#dcaeb0]/15 via-[#dcaeb0]/5 to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-7xl md:text-8xl font-black text-[#2a2724] mb-8 tracking-tight">
            Sabrina
          </h1>
          <p className="text-2xl text-[#8b7f78] max-w-3xl mx-auto leading-relaxed">
            Un viaje hacia tu verdadera imagen. Colorimetría, silueta y styling personalizado.
          </p>
        </div>
      </section>

      {/* Presentación Alexa */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm p-14 rounded-3xl shadow-lg border-2 border-[#ede8e5] hover:border-[#dcaeb0] transition duration-300">
            <h2 className="text-5xl font-black text-[#2a2724] mb-8">Hola, soy Alexa Guevara</h2>
            <p className="text-lg text-[#8b7f78] mb-6 leading-relaxed font-medium">
              Estudié Imagen Pública y llevo más de 8 años como asesora de imagen. De ahí nació Babidibu, un espacio creado con la idea de que cualquier persona pueda sentirse como una princesa, a su manera y en su propia esencia.
            </p>
            <p className="text-lg text-[#8b7f78] mb-6 leading-relaxed font-medium">
              Creo profundamente que cuando te sientes cómoda y segura, lo reflejas en todo: en tu forma de caminar, de expresarte y de habitar cada espacio.
            </p>
            <p className="text-lg text-[#8b7f78] mb-6 leading-relaxed font-medium">
              Por eso, este análisis está pensado para acompañarte a descubrir lo que mejor resalta en ti: desde tu colorimetría hasta tu silueta, para que puedas potenciar tu imagen sin perder quién eres.
            </p>
            <p className="text-xl italic text-[#dcaeb0] font-bold">
              Más que seguir reglas, se trata de conectar contigo, sentirte bien y dejar que eso hable por ti 🤍✨
            </p>
          </div>
        </div>
      </section>

      {/* Colorimetría */}
      <section className="py-32 px-6 bg-gradient-to-r from-[#dcaeb0]/5 to-[#c9a581]/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-black text-[#2a2724] mb-20 text-center">
            <span className="text-[#dcaeb0]">Colorimetría</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-lg border-2 border-[#ede8e5]">
              <h3 className="text-3xl font-black text-[#2a2724] mb-6">Tu Paleta Identificada</h3>
              <div className="mb-8 p-6 bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl">
                <p className="text-4xl font-black text-amber-900 text-center">WARM SPRING</p>
              </div>
              <p className="text-lg text-[#8b7f78] mb-6 leading-relaxed font-semibold">
                Tu piel tiene un equilibrio perfecto entre calidez y luz.
              </p>
              <p className="text-[#dcaeb0] font-bold italic">
                💡 TIP BABIDI BU: Cuando un color es correcto para ti, no es lo primero que se ve... Lo primero que se ve eres TÚ.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg border-2 border-[#ede8e5]">
                <h4 className="text-2xl font-black text-[#dcaeb0] mb-4">Colores Ideales</h4>
                <ul className="space-y-2 text-[#8b7f78] font-semibold">
                  <li>🟡 Dorado cálido</li>
                  <li>🍯 Miel</li>
                  <li>🟢 Verde oliva cálido</li>
                  <li>💚 Esmeralda cálido</li>
                  <li>🪸 Coral profundo</li>
                  <li>🧡 Terracota elegante</li>
                </ul>
              </div>

              <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg border-2 border-[#ede8e5]">
                <h4 className="text-2xl font-black text-[#dcaeb0] mb-4">Neutros Perfectos</h4>
                <ul className="space-y-2 text-[#8b7f78] font-semibold">
                  <li>🟨 Beige dorado</li>
                  <li>🍂 Nude cálido</li>
                  <li>☕ Café medio</li>
                  <li>🍫 Chocolate</li>
                  <li>⚪ Marfil (NO blanco frío)</li>
                </ul>
              </div>

              <div className="bg-red-50 backdrop-blur-sm p-8 rounded-3xl shadow-lg border-2 border-red-200">
                <h4 className="text-2xl font-black text-red-700 mb-4">Evitar</h4>
                <ul className="space-y-2 text-red-700 font-semibold">
                  <li>❌ Negro muy duro (mejor chocolate oscuro)</li>
                  <li>❌ Gris frío</li>
                  <li>❌ Rosas azulados</li>
                  <li>❌ Plateado frío</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Silueta y Styling */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="bg-gradient-to-br from-pink-50 to-red-50 p-12 rounded-3xl shadow-lg border-2 border-[#dcaeb0]">
              <h2 className="text-5xl font-black text-[#2a2724] mb-10">Tu Silueta</h2>
              <div className="mb-8 p-8 bg-white rounded-2xl border-2 border-[#dcaeb0]">
                <p className="text-4xl font-black text-[#dcaeb0] mb-4">Reloj de Arena Suave</p>
              </div>
              <div className="space-y-4">
                <p className="text-lg text-[#8b7f78] font-semibold flex items-center gap-3">
                  <span className="text-2xl">✨</span> Cintura definida
                </p>
                <p className="text-lg text-[#8b7f78] font-semibold flex items-center gap-3">
                  <span className="text-2xl">✨</span> Hombros y cadera alineados
                </p>
                <p className="text-lg text-[#8b7f78] font-semibold flex items-center gap-3">
                  <span className="text-2xl">✨</span> Curva natural elegante
                </p>
              </div>
              <div className="mt-10 p-6 bg-[#dcaeb0]/20 rounded-2xl border-2 border-[#dcaeb0]">
                <p className="text-lg font-black text-[#2a2724]">
                  🎯 OBJETIVO: Marcar cintura y seguir tu forma natural sin romperla
                </p>
              </div>
            </div>

            <div>
              <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-lg border-2 border-[#ede8e5] mb-6">
                <h3 className="text-3xl font-black text-[#dcaeb0] mb-8">Te Favorece</h3>
                <ul className="space-y-3 text-[#8b7f78] font-semibold text-lg">
                  <li>✅ Strapless como tu look Babidi bu</li>
                  <li>✅ Corset / estructura en torso</li>
                  <li>✅ Vestidos entallados</li>
                  <li>✅ Telas que caen y abrazan</li>
                  <li>✅ Tiro alto</li>
                </ul>
              </div>

              <div className="bg-red-50 p-10 rounded-3xl shadow-lg border-2 border-red-200">
                <h3 className="text-3xl font-black text-red-700 mb-8">Evitar</h3>
                <ul className="space-y-3 text-red-700 font-semibold text-lg">
                  <li>❌ Oversize sin forma</li>
                  <li>❌ Cortes rectos</li>
                  <li>❌ Demasiado volumen sin estructura</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Look Book */}
      <section className="py-32 px-6 bg-gradient-to-r from-[#dcaeb0]/5 to-[#c9a581]/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-black text-[#2a2724] mb-20 text-center">
            Look Book <span className="text-[#dcaeb0]">Babidi bu</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Look 1 */}
            <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-lg border-2 border-[#ede8e5] hover:border-[#dcaeb0] transition duration-300">
              <div className="text-5xl mb-6">✨</div>
              <h3 className="text-3xl font-black text-[#dcaeb0] mb-6">Evento Noche Elegante</h3>
              <ul className="space-y-3 text-[#8b7f78] font-semibold text-lg leading-relaxed">
                <li>👗 Vestido dorado tipo el de Babidi bu</li>
                <li>👜 Bolsa metálica gold</li>
                <li>👠 Sandalias nude o doradas</li>
                <li>✨ Makeup glow + labios cálidos</li>
              </ul>
            </div>

            {/* Look 2 */}
            <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-lg border-2 border-[#ede8e5] hover:border-[#dcaeb0] transition duration-300">
              <div className="text-5xl mb-6">🌞</div>
              <h3 className="text-3xl font-black text-[#dcaeb0] mb-6">Fresh Glow</h3>
              <p className="text-[#8b7f78] font-semibold mb-4">día / brunch / viaje</p>
              <ul className="space-y-3 text-[#8b7f78] font-semibold text-lg leading-relaxed">
                <li>👕 Set lino blanco / beige</li>
                <li>👞 Sandalias claras</li>
                <li>💍 Accesorios dorados</li>
                <li>✨ Makeup natural glow</li>
              </ul>
            </div>

            {/* Look 3 */}
            <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-lg border-2 border-[#ede8e5] hover:border-[#dcaeb0] transition duration-300">
              <div className="text-5xl mb-6">🌅</div>
              <h3 className="text-3xl font-black text-[#dcaeb0] mb-6">Sunset Power</h3>
              <p className="text-[#8b7f78] font-semibold mb-4">statement / sexy chic</p>
              <ul className="space-y-3 text-[#8b7f78] font-semibold text-lg leading-relaxed">
                <li>👗 Vestido coral / naranja intenso</li>
                <li>👠 Heels nude o dorados</li>
                <li>👜 Bolsa mini metálica</li>
                <li>💋 Labios coral o rojo cálido</li>
              </ul>
            </div>

            {/* Look 4 */}
            <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-lg border-2 border-[#ede8e5] hover:border-[#dcaeb0] transition duration-300">
              <div className="text-5xl mb-6">💙</div>
              <h3 className="text-3xl font-black text-[#dcaeb0] mb-6">Aqua Glow</h3>
              <ul className="space-y-3 text-[#8b7f78] font-semibold text-lg leading-relaxed">
                <li>👗 Vestido aqua / verde-azulado</li>
                <li>💍 Accesorios dorados</li>
                <li>👞 Sandalias nude</li>
                <li>✨ Makeup glow con tonos durazno</li>
              </ul>
            </div>

            {/* Look 5 */}
            <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-lg border-2 border-[#ede8e5] hover:border-[#dcaeb0] transition duration-300">
              <div className="text-5xl mb-6">💃</div>
              <h3 className="text-3xl font-black text-[#dcaeb0] mb-6">Potenciar Tus Curvas</h3>
              <ul className="space-y-3 text-[#8b7f78] font-semibold text-lg leading-relaxed">
                <li>👗 Vestido ajustado type bodycon (chocolate, vino, terracota)</li>
                <li>✂️ Corte con drapeado o corset</li>
                <li>👠 Tacones nude o dorados</li>
                <li>👜 Bolsa mini estructurada</li>
                <li>⌛ Cinturón delgado (opcional)</li>
              </ul>
            </div>

            {/* Look 6 */}
            <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-lg border-2 border-[#ede8e5] hover:border-[#dcaeb0] transition duration-300">
              <div className="text-5xl mb-6">🏇</div>
              <h3 className="text-3xl font-black text-[#dcaeb0] mb-6">Casual Equestrian Chic</h3>
              <ul className="space-y-3 text-[#8b7f78] font-semibold text-lg leading-relaxed">
                <li>👖 Pantalón beige / camel</li>
                <li>👕 Top blanco o nude</li>
                <li>👢 Botas type riding boots</li>
                <li>⌛ Cinturón con herraje ecuestre</li>
                <li>🧥 Blazer ligero (opcional)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Beauty Guide */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-black text-[#2a2724] mb-20 text-center">
            Beauty <span className="text-[#dcaeb0]">Guide</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-3xl shadow-lg border-2 border-amber-200">
              <h3 className="text-2xl font-black text-amber-900 mb-6">Base</h3>
              <ul className="space-y-3 text-amber-800 font-semibold">
                <li>✓ Ligera a media cobertura</li>
                <li>✓ Acabado luminoso</li>
                <li>✓ Subtono cálido / dorado</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-pink-50 p-8 rounded-3xl shadow-lg border-2 border-pink-200">
              <h3 className="text-2xl font-black text-red-900 mb-6">Blush</h3>
              <ul className="space-y-3 text-red-800 font-semibold">
                <li>🟠 Durazno</li>
                <li>🟠 Coral</li>
                <li>🟠 Salmón</li>
                <li>🟠 Rosa cálido</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-green-50 p-8 rounded-3xl shadow-lg border-2 border-yellow-200">
              <h3 className="text-2xl font-black text-yellow-900 mb-6">Ojos</h3>
              <ul className="space-y-3 text-yellow-800 font-semibold">
                <li>🟡 Dorado</li>
                <li>🟠 Bronce</li>
                <li>🟠 Cobre</li>
                <li>🟤 Café cálido</li>
                <li>🟢 Verde oliva</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-3xl shadow-lg border-2 border-orange-200">
              <h3 className="text-2xl font-black text-orange-900 mb-6">Labios</h3>
              <ul className="space-y-3 text-orange-800 font-semibold">
                <li>🟠 Nude cálido</li>
                <li>🟠 Durazno</li>
                <li>🟠 Coral</li>
                <li>🟠 Terracota</li>
                <li>🔴 Rojo tomate</li>
              </ul>
            </div>
          </div>

          <div className="bg-red-50 p-12 rounded-3xl shadow-lg border-2 border-red-200">
            <h3 className="text-3xl font-black text-red-700 mb-6">❌ Evitar en Makeup</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <ul className="space-y-3 text-red-700 font-semibold text-lg">
                <li>• Subtonos fríos (gris, plateado, lila frío)</li>
                <li>• Labiales morados o vino frío</li>
              </ul>
              <ul className="space-y-3 text-red-700 font-semibold text-lg">
                <li>• Contornos muy grises</li>
                <li>• Bases demasiado pálidas o rosadas</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mensaje Final */}
      <section className="py-32 px-6 bg-gradient-to-r from-[#dcaeb0] via-[#c9a581] to-[#a67577] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <p className="text-2xl text-white/90 mb-8 leading-relaxed font-semibold">
            Sabrina,
          </p>
          <h2 className="text-6xl md:text-7xl font-black text-white mb-12 leading-tight">
            Tu imagen no necesita transformarse...
          </h2>
          <h3 className="text-5xl font-black text-white/90 mb-16">
            necesita alinearse.
          </h3>

          <div className="space-y-6 mb-16 bg-white/20 backdrop-blur-sm p-12 rounded-3xl">
            <p className="text-2xl text-white font-bold flex items-center justify-center gap-3">
              <span>✨</span> Cuando usas tus colores y tus cortes: tu piel brilla más
            </p>
            <p className="text-2xl text-white font-bold flex items-center justify-center gap-3">
              <span>✨</span> Tu cuerpo se ve más armónico
            </p>
            <p className="text-2xl text-white font-bold flex items-center justify-center gap-3">
              <span>✨</span> Tu presencia se vuelve magnética
            </p>
          </div>

          <p className="text-4xl font-black text-white leading-tight">
            🪄 Babidi bu es ese equilibrio perfecto.
          </p>
        </div>
      </section>

      {/* Cupón */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-[#dcaeb0] to-[#c9a581] p-16 rounded-3xl shadow-2xl text-center border-4 border-dashed border-white">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8">🎁 CUPÓN ESPECIAL</h2>
            <div className="bg-white/20 backdrop-blur-sm p-8 rounded-2xl mb-8 border-2 border-white">
              <p className="text-3xl font-black text-white mb-6">VÁLIDO POR:</p>
              <ul className="space-y-4 text-2xl text-white font-bold">
                <li>💄 Maquillaje social gratuito</li>
                <li>👗 Renta de vestido gratuita</li>
              </ul>
            </div>
            <p className="text-xl text-white/90 font-semibold">
              Válido exclusivamente para Sabrina
            </p>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-32 px-6 bg-[#faf9f7]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-6xl md:text-7xl font-black text-[#2a2724] mb-8">
            ¿Lista para tu análisis personalizado?
          </h2>
          <p className="text-xl text-[#8b7f78] mb-12 max-w-2xl mx-auto leading-relaxed">
            Descubre tu verdadera paleta de colores, tu silueta ideal y cómo potenciar tu imagen de forma auténtica.
          </p>
          <a
            href="/contacto"
            className="bg-[#dcaeb0] hover:bg-[#a67577] text-white px-14 py-5 rounded-full font-black text-lg transition duration-300 transform hover:scale-110 shadow-2xl inline-block"
          >
            Agendar mi análisis
          </a>
        </div>
      </section>
    </div>
  );
}
