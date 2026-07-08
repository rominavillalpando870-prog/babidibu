import Image from 'next/image';

export default function Transformaciones() {
  const transformaciones = [
    { title: 'Transformación Nupcial', before: '/images/gallery/DSC07986.JPG', after: '/images/gallery/DSC08026 2.JPG' },
    { title: 'Glow Event', before: '/images/gallery/DSC08042.JPG', after: '/images/gallery/DSC08115.JPG' },
    { title: 'Sesión Editorial', before: '/images/gallery/DSC08132.JPG', after: '/images/gallery/DSC08174.JPG' },
    { title: 'Elegancia Clásica', before: '/images/gallery/DSC08263.JPG', after: '/images/gallery/DSC08270.JPG' },
    { title: 'Glamour Moderno', before: '/images/gallery/DSC08311.JPG', after: '/images/gallery/DSC08339.JPG' },
    { title: 'Lujo Refinado', before: '/images/gallery/DSC08354.JPG', after: '/images/gallery/DSC08683.JPG' },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Hero */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#dcaeb0]/15 via-[#dcaeb0]/5 to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-7xl md:text-8xl font-black text-[#2a2724] mb-8 tracking-tight">
            Transformaciones <span className="text-[#dcaeb0]">Reales</span>
          </h1>
          <p className="text-2xl text-[#8b7f78] max-w-3xl mx-auto leading-relaxed">
            Historias auténticas de confianza, belleza y cambio en cada sesión
          </p>
        </div>
      </section>

      {/* Antes & Después */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-5xl font-black text-[#2a2724] mb-4">Antes & Después</h2>
            <p className="text-xl text-[#8b7f78]">Pasa el mouse para ver la transformación</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {transformaciones.map((item, i) => (
              <div key={i} className="group">
                <h3 className="text-center font-bold text-[#2a2724] mb-6 text-xl">{item.title}</h3>
                <div className="relative aspect-square rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition duration-300">
                  <Image
                    src={item.before}
                    alt="Before"
                    fill
                    className="object-cover group-hover:opacity-0 transition duration-500"
                  />
                  <Image
                    src={item.after}
                    alt="After"
                    fill
                    className="object-cover opacity-0 group-hover:opacity-100 transition duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500 bg-black/20">
                    <div className="bg-[#dcaeb0] text-white px-8 py-4 rounded-full text-lg font-black">
                      ✨ Ver transformación
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-32 px-6 bg-gradient-to-r from-[#dcaeb0]/10 to-[#c9a581]/10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-black text-[#2a2724] mb-20 text-center tracking-tight">
            Historias de <span className="text-[#dcaeb0]">Nuestras Clientas</span>
          </h2>

          <div className="space-y-8">
            {[
              { name: 'Magdalena', event: 'Boda', text: 'No solo me ayudaron a verme increíble; me hicieron sentir como la mejor versión de mí misma. La experiencia fue mágica.' },
              { name: 'Victoria', event: 'Gala', text: 'La experiencia fue tan especial como el evento mismo. Cada detalle fue cuidado con amor y profesionalismo extraordinario.' },
              { name: 'Sofía', event: 'Evento Corporativo', text: 'Salí de Babidi bu transformada, segura y lista para brillar. Volvería una y mil veces sin dudarlo.' },
            ].map((testimonial, i) => (
              <div key={i} className="bg-white/90 backdrop-blur-sm p-10 rounded-3xl border-2 border-transparent hover:border-[#dcaeb0] shadow-lg hover:shadow-xl transition duration-300">
                <div className="flex gap-2 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-[#dcaeb0] text-2xl">★</span>
                  ))}
                </div>
                <p className="text-xl text-[#2a2724] mb-8 leading-relaxed font-medium">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-black text-[#2a2724] text-lg">{testimonial.name}</p>
                    <p className="text-sm text-[#dcaeb0] font-bold">{testimonial.event}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
