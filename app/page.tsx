'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Hero - Video Background */}
      <section className="relative overflow-hidden min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/images/videos/BabidiBu Trailer (ALTA).mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#dcaeb0]/35 via-[#dcaeb0]/15 to-[#faf9f7]/95" />
        </div>

        <div className="relative z-20 text-center max-w-3xl px-6">
          <div className="mb-12">
            <h1 className="text-7xl md:text-8xl font-black tracking-tighter leading-tight text-[#2a2724] mb-8 animate-fade-in">
              Tu transformación<br /><span className="text-[#dcaeb0]">comienza aquí</span>
            </h1>
          </div>

          <p className="text-lg md:text-2xl text-[#8b7f78] mb-16 leading-relaxed max-w-2xl mx-auto font-medium">
            No es solo moda, belleza o asesoría. Es la experiencia de sentirte segura, radiante y extraordinaria.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/contacto"
              className="bg-[#dcaeb0] hover:bg-[#a67577] text-white px-12 py-5 rounded-full font-bold text-lg transition duration-300 transform hover:scale-110 shadow-xl hover:shadow-2xl inline-block"
            >
              Agenda tu cita
            </Link>
            <Link
              href="/nosotras"
              className="border-3 border-[#dcaeb0] text-[#2a2724] hover:bg-[#dcaeb0] hover:text-white px-12 py-5 rounded-full font-bold text-lg transition duration-300 inline-block"
            >
              Descubre más
            </Link>
          </div>
        </div>
      </section>

      {/* Experiencias */}
      <section className="py-20 px-6 relative">
        <div className="absolute inset-0 opacity-5 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-7xl font-black text-[#2a2724] mb-6">
              Experiencias de <span className="text-[#dcaeb0]">belleza</span>
            </h2>
            <p className="text-xl text-[#8b7f78] max-w-2xl mx-auto">
              Creamos momentos inolvidables. Cada celebración merece una experiencia extraordinaria
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Renta', 'Venta', 'Maquillaje', 'Peinado', 'Asesoría', 'Colorimetría', 'Análisis', 'Accesorios'].map((service, i) => (
              <Link key={i} href="/servicios" className="group">
                <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border-2 border-[#ede8e5] hover:border-[#dcaeb0] hover:bg-white shadow-lg hover:shadow-2xl transition duration-300 text-center h-full">
                  <div className="text-5xl mb-4 group-hover:scale-125 transition duration-300">
                    {'👗💚💄💇✨🎨👤💍'[i]}
                  </div>
                  <h3 className="text-lg font-bold text-[#2a2724]">{service}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA con Rosa Palo */}
      <section className="py-24 px-6 bg-gradient-to-r from-[#dcaeb0] to-[#a67577] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-6xl md:text-7xl font-black text-white mb-8">
            ¿Lista para brillar?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Cada momento especial merece ser memorable. Deja que Babidi bu te ayude a vivir tu mejor versión.
          </p>
          <Link
            href="/contacto"
            className="bg-white hover:bg-[#faf9f7] text-[#dcaeb0] px-14 py-5 rounded-full font-black text-lg transition duration-300 transform hover:scale-110 shadow-2xl inline-block"
          >
            Agenda tu transformación
          </Link>
        </div>
      </section>

      {/* Manifiesto */}
      <section className="py-32 px-6 bg-[#faf9f7]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-7xl font-black text-[#2a2724] mb-16">
            <span className="text-[#dcaeb0]">Nuestro</span> Manifiesto
          </h2>
          <div className="space-y-8 max-w-3xl mx-auto">
            <p className="text-2xl font-black text-[#dcaeb0] leading-relaxed">
              En Babidi bu creemos que la belleza no consiste en parecer alguien más,
            </p>
            <p className="text-2xl font-bold text-[#2a2724] leading-relaxed">
              sino en descubrir la mejor versión de ti misma.
            </p>
            <div className="border-t-2 border-[#dcaeb0]/30 pt-8 space-y-4 text-lg text-[#8b7f78]">
              <p>✨ Creemos en la <span className="font-bold text-[#dcaeb0]">elegancia</span> que nace de la confianza.</p>
              <p>✨ En la <span className="font-bold text-[#dcaeb0]">moda</span> que expresa personalidad.</p>
              <p>✨ En los <span className="font-bold text-[#dcaeb0]">detalles</span> que hacen inolvidable un momento.</p>
              <p>✨ Y en que cada mujer <span className="font-bold text-[#dcaeb0]">merece sentirse extraordinaria</span>.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vestimos Momentos */}
      <section className="py-32 px-6 bg-gradient-to-r from-[#dcaeb0] via-[#c9a581] to-[#a67577]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-8xl font-black text-white mb-12 leading-tight">
            Vestimos<br />Momentos
          </h2>
          <p className="text-2xl text-white/95 mb-8 leading-relaxed font-semibold">
            No vendemos vestidos. Creamos recuerdos con estilo.
          </p>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Cada celebración merece una experiencia extraordinaria. Los grandes momentos comienzan en Babidi bu.
          </p>
        </div>
      </section>

      {/* Exploración */}
      <section className="py-20 px-6 bg-[#faf9f7]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/nosotras" className="group">
              <div className="bg-gradient-to-br from-[#ede8e5] to-[#dcaeb0]/10 p-12 rounded-3xl hover:from-[#dcaeb0]/20 hover:to-[#dcaeb0]/5 transition duration-300 text-center border-2 border-transparent hover:border-[#dcaeb0]">
                <div className="text-6xl mb-6">✨</div>
                <h3 className="text-2xl font-bold text-[#2a2724] mb-4">Nosotras</h3>
                <p className="text-[#8b7f78] mb-8">Historia, misión y valores que nos definen</p>
                <span className="text-[#dcaeb0] font-bold group-hover:translate-x-2 transition inline-block">Conocer →</span>
              </div>
            </Link>

            <Link href="/galeria" className="group">
              <div className="bg-gradient-to-br from-[#ede8e5] to-[#dcaeb0]/10 p-12 rounded-3xl hover:from-[#dcaeb0]/20 hover:to-[#dcaeb0]/5 transition duration-300 text-center border-2 border-transparent hover:border-[#dcaeb0]">
                <div className="text-6xl mb-6">📷</div>
                <h3 className="text-2xl font-bold text-[#2a2724] mb-4">Galería</h3>
                <p className="text-[#8b7f78] mb-8">31 momentos de belleza y transformación</p>
                <span className="text-[#dcaeb0] font-bold group-hover:translate-x-2 transition inline-block">Ver →</span>
              </div>
            </Link>

            <Link href="/transformaciones" className="group">
              <div className="bg-gradient-to-br from-[#ede8e5] to-[#dcaeb0]/10 p-12 rounded-3xl hover:from-[#dcaeb0]/20 hover:to-[#dcaeb0]/5 transition duration-300 text-center border-2 border-transparent hover:border-[#dcaeb0]">
                <div className="text-6xl mb-6">✨</div>
                <h3 className="text-2xl font-bold text-[#2a2724] mb-4">Transformaciones</h3>
                <p className="text-[#8b7f78] mb-8">Antes y después de nuestras clientas</p>
                <span className="text-[#dcaeb0] font-bold group-hover:translate-x-2 transition inline-block">Inspirarse →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
