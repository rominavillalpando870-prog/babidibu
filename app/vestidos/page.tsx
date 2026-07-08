'use client';

import ProductCarousel from '@/components/ProductCarousel';

export default function Vestidos() {
  const products = [
    {
      id: 'vestido-1',
      name: 'Elegancia Clásica',
      images: [
        '/images/vestidos/DSC07986.JPG',
        '/images/vestidos/DSC08026 2.JPG',
      ],
    },
    {
      id: 'vestido-2',
      name: 'Romanticismo Moderno',
      images: [
        '/images/vestidos/DSC08042.JPG',
        '/images/vestidos/DSC08115.JPG',
        '/images/vestidos/DSC08132.JPG',
      ],
    },
    {
      id: 'vestido-3',
      name: 'Sofisticación Pura',
      images: [
        '/images/vestidos/DSC08174.JPG',
        '/images/vestidos/DSC08263.JPG',
        '/images/vestidos/DSC08270.JPG',
      ],
    },
    {
      id: 'vestido-4',
      name: 'Glamour Nocturno',
      images: [
        '/images/vestidos/DSC08271 2.JPG',
        '/images/vestidos/DSC08311.JPG',
        '/images/vestidos/DSC08339.JPG',
        '/images/vestidos/DSC08354.JPG',
      ],
    },
    {
      id: 'vestido-5',
      name: 'Encanto Femenino',
      images: [
        '/images/vestidos/DSC08683.JPG',
        '/images/vestidos/DSC08697.JPG',
        '/images/vestidos/DSC08735.JPG',
      ],
    },
    {
      id: 'vestido-6',
      name: 'Lujo Contemporáneo',
      images: [
        '/images/vestidos/DSC08790.JPG',
        '/images/vestidos/DSC08804.JPG',
        '/images/vestidos/DSC08820.JPG',
      ],
    },
    {
      id: 'vestido-7',
      name: 'Gracia Atemporal',
      images: [
        '/images/vestidos/DSC08902.JPG',
        '/images/vestidos/DSC08912.JPG',
        '/images/vestidos/DSC08931.JPG',
      ],
    },
    {
      id: 'vestido-8',
      name: 'Esplendor Radiant',
      images: [
        '/images/vestidos/DSC08936.JPG',
        '/images/vestidos/DSC08970.JPG',
        '/images/vestidos/DSC09023.JPG',
      ],
    },
    {
      id: 'vestido-9',
      name: 'Belleza Envolvente',
      images: [
        '/images/vestidos/DSC09050.JPG',
        '/images/vestidos/DSC09064.JPG',
      ],
    },
    {
      id: 'vestido-10',
      name: 'Transformación Sublime',
      images: [
        '/images/vestidos/DSC09072.JPG',
        '/images/vestidos/DSC09076.JPG',
        '/images/vestidos/DSC09098 2.JPG',
        '/images/vestidos/DSC09127.JPG',
        '/images/vestidos/DSC09154.JPG',
      ],
    },
  ];

  const productsWithCarousel = products.filter((p) => p.images.length > 2);

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Hero */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#dcaeb0]/15 via-[#dcaeb0]/5 to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-7xl md:text-8xl font-black text-[#2a2724] mb-8 tracking-tight">
            Nuestros <span className="text-[#dcaeb0]">Vestidos</span>
          </h1>
          <p className="text-2xl text-[#8b7f78] max-w-3xl mx-auto leading-relaxed">
            Una cuidada selección de diseños exclusivos para tus momentos más especiales. Renta y venta de vestidos para bodas, gala, graduaciones y eventos.
          </p>
        </div>
      </section>

      {/* Productos con Carruseles */}
      {productsWithCarousel.length > 0 && (
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-black text-[#2a2724] mb-20 text-center">
              Colección Exclusiva
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
              {productsWithCarousel.map((product) => (
                <ProductCarousel
                  key={product.id}
                  productId={product.id}
                  productName={product.name}
                  images={product.images}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Otros productos */}
      {products.filter((p) => p.images.length <= 2).length > 0 && (
        <section className="py-32 px-6 bg-gradient-to-r from-[#dcaeb0]/5 to-[#c9a581]/5">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-black text-[#2a2724] mb-20 text-center">
              Más Opciones
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
              {products
                .filter((p) => p.images.length <= 2)
                .map((product) => (
                  <ProductCarousel
                    key={product.id}
                    productId={product.id}
                    productName={product.name}
                    images={product.images}
                  />
                ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-32 px-6 bg-gradient-to-r from-[#dcaeb0] via-[#c9a581] to-[#a67577] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-6xl md:text-7xl font-black text-white mb-8">
            ¿Encontraste tu vestido perfecto?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Nuestro equipo te ayudará a elegir el diseño perfecto para tu evento especial. Agenda una cita y vive la experiencia Babidi bu.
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
