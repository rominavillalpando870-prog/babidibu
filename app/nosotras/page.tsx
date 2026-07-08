import Image from 'next/image';

export default function Nosotras() {
  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Hero */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#dcaeb0]/15 via-[#dcaeb0]/5 to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-7xl md:text-8xl font-black text-[#2a2724] mb-8 tracking-tight">
            Nosotras<span className="text-[#dcaeb0]">.</span>
          </h1>
          <p className="text-2xl text-[#8b7f78] max-w-3xl mx-auto leading-relaxed">
            Más que una boutique y estudio de belleza. Una experiencia integral de transformación y confianza.
          </p>
        </div>
      </section>

      {/* ¿Qué es Babidi bu? */}
      <section className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="aspect-square relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/gallery/DSC08042.JPG"
                  alt="Babidi bu Experience"
                  fill
                  className="object-cover hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#dcaeb0]/30 to-transparent" />
              </div>
            </div>

            <div className="order-1 md:order-2">
              <h2 className="text-6xl md:text-7xl font-black mb-10 text-[#2a2724] tracking-tight leading-tight">
                ¿Qué es <span className="text-[#dcaeb0]">Babidi bu</span>?
              </h2>
              <p className="text-xl text-[#8b7f78] mb-8 leading-relaxed font-medium">
                Somos más que una boutique o estudio de belleza. Somos un espacio integral donde la moda, la imagen personal y la belleza se unen para crear una experiencia completa.
              </p>
              <p className="text-xl text-[#8b7f78] mb-10 leading-relaxed font-medium">
                Cada clienta es una oportunidad para transformar la manera en que se prepara para sus momentos especiales, convirtiéndolos en experiencias memorables llenas de confianza.
              </p>
              <div className="mt-10 pt-10 border-t-2 border-[#ede8e5]">
                <p className="text-2xl italic text-[#dcaeb0] font-black">
                  "Cuando una mujer se siente bien consigo misma, lo refleja en cada paso que da."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Misión & Visión */}
      <section className="py-32 px-6 bg-gradient-to-r from-[#dcaeb0]/15 to-[#c9a581]/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white/90 backdrop-blur-sm p-14 rounded-3xl shadow-lg border-2 border-transparent hover:border-[#dcaeb0] transition duration-300">
              <h3 className="text-4xl font-black text-[#dcaeb0] mb-8">Nuestra Misión</h3>
              <p className="text-lg text-[#8b7f78] leading-relaxed font-medium">
                Transformar la manera en que las mujeres viven el proceso de prepararse para sus eventos especiales, convirtiéndolo en una experiencia memorable, divertida y llena de confianza.
              </p>
              <p className="text-lg text-[#8b7f78] leading-relaxed mt-8 font-medium">
                Queremos que cada clienta salga de Babidi bu sintiéndose segura de sí misma, empoderada y lista para brillar en su mejor momento.
              </p>
            </div>

            <div className="bg-white/90 backdrop-blur-sm p-14 rounded-3xl shadow-lg border-2 border-transparent hover:border-[#dcaeb0] transition duration-300">
              <h3 className="text-4xl font-black text-[#dcaeb0] mb-8">Nuestra Visión</h3>
              <p className="text-lg text-[#8b7f78] leading-relaxed font-medium">
                Convertirnos en un referente de moda, belleza e imagen personal, ofreciendo una experiencia integral y personalizada para cada mujer que nos visite.
              </p>
              <p className="text-lg text-[#8b7f78] leading-relaxed mt-8 font-medium">
                Construir una comunidad de mujeres que confíen en Babidi bu y seguir creciendo para llevar transformación a más personas en CDMX y más allá.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-black text-[#2a2724] mb-20 text-center tracking-tight">
            Nuestros <span className="text-[#dcaeb0]">Valores</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Elegancia', desc: 'Sofisticación en cada detalle, desde los servicios hasta la experiencia completa.', emoji: '✨' },
              { title: 'Glamour', desc: 'Resaltamos la belleza innata de cada mujer con profesionalismo y talento.', emoji: '💄' },
              { title: 'Feminidad', desc: 'Celebramos la esencia y autenticidad de cada clienta sin compromisos.', emoji: '🌸' },
              { title: 'Transformación', desc: 'Llevamos a nuestras clientas a vivir su mejor versión en cada momento.', emoji: '✨' },
              { title: 'Confianza', desc: 'Creamos un espacio seguro donde cada mujer se siente apoyada y comprendida.', emoji: '💪' },
              { title: 'Autenticidad', desc: 'No seguimos tendencias, resaltamos lo que realmente te favorece y te define.', emoji: '💎' },
            ].map((valor, i) => (
              <div key={i} className="group">
                <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 border-2 border-[#ede8e5] hover:border-[#dcaeb0] h-full">
                  <div className="text-5xl mb-6 group-hover:scale-125 transition duration-300">{valor.emoji}</div>
                  <h3 className="text-2xl font-black text-[#2a2724] mb-4">{valor.title}</h3>
                  <p className="text-[#8b7f78] leading-relaxed font-medium">{valor.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filosofía */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-7xl font-black text-[#2a2724] mb-12">
            Nuestra <span className="text-[#dcaeb0]">Filosofía</span>
          </h2>
          <p className="text-3xl italic font-semibold text-[#dcaeb0] max-w-3xl mx-auto leading-relaxed">
            "Creemos que prepararte para un evento debería ser parte del recuerdo,<br />no una fuente de estrés."
          </p>
        </div>
      </section>

      {/* Promesa */}
      <section className="py-32 px-6 bg-gradient-to-r from-[#dcaeb0] via-[#c9a581] to-[#a67577] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-6xl md:text-7xl font-black text-white mb-10 tracking-tight">
            Nuestra <span className="text-white/90">Promesa</span>
          </h2>
          <p className="text-2xl text-white/95 leading-relaxed font-medium mb-8">
            En Babidi bu nos comprometemos a que cada mujer se sienta escuchada, acompañada y segura.
          </p>
          <p className="text-3xl font-black text-white leading-relaxed">
            No vendemos vestidos o maquillaje.<br /><span className="text-white/90">Vestimos momentos</span> que quedarán en tu corazón.
          </p>
        </div>
      </section>
    </div>
  );
}
