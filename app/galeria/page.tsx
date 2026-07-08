import Image from 'next/image';

const FOTOS = [
  'DSC07986.JPG',
  'DSC08026 2.JPG',
  'DSC08042.JPG',
  'DSC08115.JPG',
  'DSC08132.JPG',
  'DSC08174.JPG',
  'DSC08263.JPG',
  'DSC08270.JPG',
  'DSC08271 2.JPG',
  'DSC08311.JPG',
  'DSC08339.JPG',
  'DSC08354.JPG',
  'DSC08683.JPG',
  'DSC08697.JPG',
  'DSC08735.JPG',
  'DSC08790.JPG',
  'DSC08804.JPG',
  'DSC08820.JPG',
  'DSC08902.JPG',
  'DSC08912.JPG',
  'DSC08931.JPG',
  'DSC08936.JPG',
  'DSC08970.JPG',
  'DSC09023.JPG',
  'DSC09050.JPG',
  'DSC09064.JPG',
  'DSC09072.JPG',
  'DSC09076.JPG',
  'DSC09098 2.JPG',
  'DSC09127.JPG',
  'DSC09154.JPG',
];

export default function Galeria() {
  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Hero */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#dcaeb0]/15 via-[#dcaeb0]/5 to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-7xl md:text-8xl font-black text-[#2a2724] mb-8 tracking-tight">
            Galería <span className="text-[#dcaeb0]">Exclusiva</span>
          </h1>
          <p className="text-2xl text-[#8b7f78] max-w-3xl mx-auto leading-relaxed">
            31 momentos de transformación, elegancia y confianza capturados en cada sesión
          </p>
        </div>
      </section>

      {/* Galería */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {FOTOS.map((foto, i) => (
              <div key={i} className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300">
                <Image
                  src={`/images/gallery/${foto}`}
                  alt={`Galería ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#dcaeb0]/40 via-transparent to-transparent group-hover:from-[#dcaeb0]/60 transition duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Experiencia */}
      <section className="py-32 px-6 bg-gradient-to-r from-[#dcaeb0]/10 to-[#c9a581]/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-6xl md:text-7xl font-black text-[#2a2724] mb-8 tracking-tight">
              La Experiencia en <span className="text-[#dcaeb0]">Video</span>
            </h2>
            <p className="text-2xl text-[#8b7f78] max-w-2xl mx-auto leading-relaxed">
              Vive a través de las lentes cómo transformamos a nuestras clientas
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20">
            <video
              controls
              playsInline
              className="w-full h-auto bg-black"
            >
              <source src="/images/videos/BabidiBu Experiencia (ALTA).mp4" type="video/mp4" />
              Tu navegador no soporta video HTML5
            </video>
          </div>
        </div>
      </section>
    </div>
  );
}
