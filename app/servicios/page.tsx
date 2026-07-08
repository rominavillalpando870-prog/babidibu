'use client';

import { useState } from 'react';

export default function Servicios() {
  const [expandedService, setExpandedService] = useState<number | null>(null);

  const services = [
    {
      name: 'Vestidos',
      icon: '👗',
      desc: 'Renta y venta exclusiva',
      long: 'Contamos con una exclusiva selección de vestidos en renta y venta para bodas, graduaciones, galas, eventos sociales y ocasiones especiales. Nuestro objetivo es ayudarte a encontrar el diseño que refleje tu personalidad, favorezca tu silueta y te haga sentir segura y espectacular.'
    },
    {
      name: 'Maquillaje Profesional',
      icon: '💄',
      desc: 'Técnicas que realzan tu esencia',
      long: 'Realzamos tu belleza con técnicas profesionales adaptadas a tus facciones, estilo y tipo de evento. Utilizamos productos de alta calidad para lograr un maquillaje elegante, duradero y pensado para resaltar tu esencia.'
    },
    {
      name: 'Peinado',
      icon: '💇',
      desc: 'Diseños que complementan tu look',
      long: 'Diseñamos peinados personalizados que complementan tu maquillaje, vestuario y estilo. Ya sea un look clásico, romántico, moderno o sofisticado, buscamos que luzcas impecable durante todo tu evento.'
    },
    {
      name: 'Joyería y Accesorios',
      icon: '💎',
      desc: 'Detalles que hacen la diferencia',
      long: 'Los detalles hacen la diferencia. Contamos con una cuidada selección de joyería y accesorios para complementar tu look con equilibrio, elegancia y personalidad, logrando un conjunto armonioso de principio a fin.'
    },
    {
      name: 'Bolsas',
      icon: '👜',
      desc: 'El toque final perfecto',
      long: 'Ofrecemos bolsas para renta que aportan el toque final perfecto a cualquier outfit. Nuestra colección incluye diseños elegantes y versátiles para diferentes estilos y ocasiones, permitiéndote completar tu look sin necesidad de realizar una gran inversión.'
    },
    {
      name: 'Fotografía',
      icon: '📸',
      desc: 'Captura momentos para la vida',
      long: 'Capturamos momentos especiales a través de sesiones fotográficas diseñadas para reflejar tu personalidad y resaltar cada detalle de tu imagen. Queremos que, además de sentirte increíble, conserves recuerdos que perduren toda la vida.'
    },
    {
      name: 'Eventos Privados',
      icon: '🎉',
      desc: 'Experiencias personalizadas e inolvidables',
      long: 'Creamos experiencias personalizadas para despedidas de soltera, cumpleaños, reuniones entre amigas, eventos corporativos y celebraciones especiales. Diseñamos cada detalle para que tú y tus invitados disfruten de un momento único e inolvidable.'
    },
    {
      name: 'Asesoría de Imagen',
      icon: '✨',
      desc: 'Descubre tu estilo auténtico',
      long: 'Te ayudamos a descubrir el estilo que mejor representa quién eres. Analizamos tu personalidad, objetivos, estilo de vida y preferencias para construir una imagen auténtica, funcional y alineada con la impresión que deseas proyectar.'
    },
    {
      name: 'Colorimetría',
      icon: '🌈',
      desc: 'Colores que te hacen luminosa',
      long: 'Mediante un análisis personalizado identificamos la paleta de colores que mejor armoniza con tu piel, ojos y cabello. Esto te permitirá elegir ropa, maquillaje y accesorios que resalten tu belleza de manera natural y hagan que te veas más luminosa y favorecida.'
    },
    {
      name: 'Styling',
      icon: '👠',
      desc: 'Vestuario armonioso completo',
      long: 'Creamos propuestas de vestuario completas para cada ocasión, combinando prendas, accesorios, maquillaje y peinado en un look totalmente armonioso. Nuestro servicio de styling busca que cada detalle trabaje en conjunto para reflejar tu personalidad y hacerte sentir segura en cualquier evento.'
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Hero */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#dcaeb0]/15 via-[#dcaeb0]/5 to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-7xl md:text-8xl font-black text-[#2a2724] mb-8 tracking-tight">
            Nuestras <span className="text-[#dcaeb0]">Experiencias</span>
          </h1>
          <p className="text-2xl text-[#8b7f78] max-w-3xl mx-auto leading-relaxed mb-6">
            Creamos experiencias de belleza, imagen y estilo para que disfrutes cada momento importante de tu vida
          </p>
          <p className="text-xl italic text-[#dcaeb0] max-w-2xl mx-auto">
            "Prepararte para un evento debería ser parte del recuerdo, no una fuente de estrés"
          </p>
        </div>
      </section>

      {/* Servicios Grid */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                onClick={() => setExpandedService(expandedService === i ? null : i)}
                className="group cursor-pointer"
              >
                <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 border-2 border-[#ede8e5] hover:border-[#dcaeb0] hover:bg-white h-full">
                  <div className="text-6xl mb-6 group-hover:scale-125 transition duration-300">{service.icon}</div>
                  <h3 className="text-2xl font-black text-[#2a2724] mb-3">{service.name}</h3>
                  <p className="text-[#8b7f78] mb-6 leading-relaxed font-medium">{service.desc}</p>

                  {expandedService === i && (
                    <div className="mt-8 pt-8 border-t-2 border-[#ede8e5] animate-in fade-in duration-300">
                      <p className="text-[#8b7f78] leading-relaxed text-lg">{service.long}</p>
                    </div>
                  )}

                  <button className="text-[#dcaeb0] font-black text-sm mt-6 group-hover:translate-x-1 transition inline-block">
                    {expandedService === i ? '− Colapsar' : '+ Expandir'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 bg-gradient-to-r from-[#dcaeb0] via-[#c9a581] to-[#a67577] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-6xl md:text-7xl font-black text-white mb-8">
            ¿Listo para transformarte?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Combina nuestros servicios y crea tu paquete personalizado. Cada transformación es única.
          </p>
          <a
            href="/contacto"
            className="bg-white hover:bg-[#faf9f7] text-[#dcaeb0] px-14 py-5 rounded-full font-black text-lg transition duration-300 transform hover:scale-110 shadow-2xl inline-block"
          >
            Agendar consulta
          </a>
        </div>
      </section>
    </div>
  );
}
