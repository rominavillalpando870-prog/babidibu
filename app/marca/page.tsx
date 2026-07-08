'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function Marca() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    {
      id: 'papeleria',
      name: 'Papelería',
      desc: 'Tarjetas, hojas membretadas, etiquetas y más',
      icon: '📄',
    },
    {
      id: 'indumentaria',
      name: 'Indumentaria',
      desc: 'Camisas polo staff y chofer',
      icon: '👕',
    },
    {
      id: 'aplicaciones',
      name: 'Aplicaciones',
      desc: 'Accesorios, eventos y más',
      icon: '✨',
    },
    {
      id: 'grafica',
      name: 'Elementos Gráficos',
      desc: 'Motivos, gráficas y texturas',
      icon: '🎨',
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Hero */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#dcaeb0]/15 via-[#dcaeb0]/5 to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-7xl md:text-8xl font-black text-[#2a2724] mb-8 tracking-tight">
            Manual de <span className="text-[#dcaeb0]">Marca</span>
          </h1>
          <p className="text-2xl text-[#8b7f78] max-w-3xl mx-auto leading-relaxed">
            Descubre cómo se aplica el universo visual BABIDIBU en cada elemento, material y experiencia
          </p>
        </div>
      </section>

      {/* Categorías */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-black text-[#2a2724] mb-16 text-center">Explorar Marca</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() =>
                  setSelectedCategory(selectedCategory === cat.id ? null : cat.id)
                }
                className="group text-left"
              >
                <div
                  className={`p-10 rounded-3xl transition duration-300 border-2 h-full ${
                    selectedCategory === cat.id
                      ? 'bg-[#dcaeb0] border-[#dcaeb0] text-white'
                      : 'bg-white/80 backdrop-blur-sm border-[#ede8e5] hover:border-[#dcaeb0] text-[#2a2724]'
                  }`}
                >
                  <div className="text-5xl mb-4">{cat.icon}</div>
                  <h3 className="text-2xl font-black mb-2">{cat.name}</h3>
                  <p
                    className={`text-sm ${
                      selectedCategory === cat.id
                        ? 'text-white/90'
                        : 'text-[#8b7f78]'
                    }`}
                  >
                    {cat.desc}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Contenido Dinámico */}
          {selectedCategory === 'papeleria' && (
            <div className="animate-in fade-in">
              <div className="bg-white/80 backdrop-blur-sm p-12 rounded-3xl border-2 border-[#dcaeb0]/20">
                <h3 className="text-4xl font-black text-[#2a2724] mb-10">
                  Papelería BABIDIBU
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-2xl font-bold text-[#dcaeb0]">Artículos incluidos:</h4>
                    <ul className="space-y-2 text-lg text-[#8b7f78]">
                      <li>✓ Tarjetas de presentación (9x5cm)</li>
                      <li>✓ Hojas membretadas (láser/offset)</li>
                      <li>✓ Etiquetas de ropa (3.5x2cm)</li>
                      <li>✓ Etiquetas de precios (5x3.5cm)</li>
                      <li>✓ Folders (23.5x34cm)</li>
                      <li>✓ Sobres personalizados</li>
                      <li>✓ Blocks de notas</li>
                      <li>✓ Stickers y viniles</li>
                    </ul>
                  </div>
                  <div className="aspect-square bg-gradient-to-br from-[#dcaeb0]/20 to-[#c9a581]/10 rounded-2xl flex items-center justify-center">
                    <p className="text-center text-[#8b7f78]">
                      Colecciones de papelería en rosa palo y tonos cálidos
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedCategory === 'indumentaria' && (
            <div className="animate-in fade-in">
              <div className="bg-white/80 backdrop-blur-sm p-12 rounded-3xl border-2 border-[#dcaeb0]/20">
                <h3 className="text-4xl font-black text-[#2a2724] mb-10">
                  Indumentaria BABIDIBU
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-2xl font-bold text-[#dcaeb0] mb-3">
                        Camisa Tipo Polo
                      </h4>
                      <p className="text-lg text-[#8b7f78] mb-4">
                        Disponible en dos versiones profesionales para el equipo BABIDIBU:
                      </p>
                      <ul className="space-y-3 text-[#8b7f78]">
                        <li>👕 <span className="font-bold">Staff</span> - Para coordinadores y asesoras</li>
                        <li>🚗 <span className="font-bold">Chofer</span> - Para personal de transporte</li>
                      </ul>
                    </div>
                    <div className="bg-[#dcaeb0]/10 p-4 rounded-lg">
                      <p className="text-sm text-[#8b7f78]">
                        Cada pieza incorpora el logo BABIDIBU con precisión y elegancia
                      </p>
                    </div>
                  </div>
                  <div className="aspect-square bg-gradient-to-br from-[#dcaeb0]/20 to-[#c9a581]/10 rounded-2xl flex items-center justify-center">
                    <p className="text-center text-[#8b7f78]">
                      Prendas profesionales con identidad visual clara
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedCategory === 'aplicaciones' && (
            <div className="animate-in fade-in">
              <div className="bg-white/80 backdrop-blur-sm p-12 rounded-3xl border-2 border-[#dcaeb0]/20">
                <h3 className="text-4xl font-black text-[#2a2724] mb-10">
                  Aplicaciones de Marca
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-2xl font-bold text-[#dcaeb0] mb-4">
                      40+ Aplicaciones incluidas
                    </h4>
                    <div className="grid grid-cols-2 gap-3 text-sm text-[#8b7f78]">
                      <div>✓ Plumas</div>
                      <div>✓ Espejos</div>
                      <div>✓ Pulseras</div>
                      <div>✓ USB</div>
                      <div>✓ Bolsas tote</div>
                      <div>✓ Copas</div>
                      <div>✓ Termos</div>
                      <div>✓ Tazas</div>
                      <div>✓ Etiquetas botellas</div>
                      <div>✓ Velas</div>
                      <div>✓ Cajas pañuelos</div>
                      <div>✓ Llaveros</div>
                      <div>✓ Porta trajes</div>
                      <div>✓ Ganchos</div>
                      <div>✓ Cortinas</div>
                      <div>✓ Cojines</div>
                      <div>✓ Alfombras</div>
                      <div>✓ Camionetas</div>
                      <div>✓ Letreros neon</div>
                      <div>✓ Y más...</div>
                    </div>
                  </div>
                  <div className="aspect-square bg-gradient-to-br from-[#dcaeb0]/20 to-[#c9a581]/10 rounded-2xl flex items-center justify-center">
                    <p className="text-center text-[#8b7f78]">
                      Universo visual BABIDIBU en cada aplicación
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedCategory === 'grafica' && (
            <div className="animate-in fade-in">
              <div className="bg-white/80 backdrop-blur-sm p-12 rounded-3xl border-2 border-[#dcaeb0]/20">
                <h3 className="text-4xl font-black text-[#2a2724] mb-10">
                  Elementos Gráficos
                </h3>
                <div className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-2xl font-bold text-[#dcaeb0] mb-4">
                        Gráficas Complementarias
                      </h4>
                      <ul className="space-y-3 text-[#8b7f78]">
                        <li>
                          <span className="font-bold">Gráfica Opaca</span>
                          <p className="text-sm">Elemento decorativo semi-transparente</p>
                        </li>
                        <li>
                          <span className="font-bold">Gráfica sobre Rosa</span>
                          <p className="text-sm">Motivo sobre fondo rosa palo</p>
                        </li>
                        <li>
                          <span className="font-bold">Gráfica sobre Blanco</span>
                          <p className="text-sm">Motivo sobre fondo blanco cálido</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-[#dcaeb0] mb-4">
                        Texturas & Degradados
                      </h4>
                      <ul className="space-y-3 text-[#8b7f78]">
                        <li>
                          <span className="font-bold">Textura Degradado V1</span>
                          <p className="text-sm">Gradiente rosa suave</p>
                        </li>
                        <li>
                          <span className="font-bold">Textura Degradado V2</span>
                          <p className="text-sm">Degradado rosa intenso</p>
                        </li>
                        <li>
                          <span className="font-bold">Patrones decorativos</span>
                          <p className="text-sm">Fondos y elementos complementarios</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-[#dcaeb0]/10 to-[#c9a581]/10 p-8 rounded-2xl">
                    <p className="text-[#8b7f78] leading-relaxed">
                      Estos elementos gráficos se utilizan de forma estratégica en toda la identidad visual para crear cohesión, elegancia y un sentido de profesionalismo premium.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Brand Values */}
      <section className="py-32 px-6 bg-gradient-to-r from-[#dcaeb0]/10 to-[#c9a581]/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-6xl font-black text-[#2a2724] mb-10">
            Principios de Marca
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/90 backdrop-blur-sm p-10 rounded-2xl border-2 border-transparent hover:border-[#dcaeb0] transition">
              <h3 className="text-2xl font-black text-[#dcaeb0] mb-4">Tipografía</h3>
              <p className="text-[#8b7f78] leading-relaxed">
                Avenir en sus variantes Book, Medium y Black. Interlineado 17-29, tracking 20. Precisión y elegancia en cada letra.
              </p>
            </div>
            <div className="bg-white/90 backdrop-blur-sm p-10 rounded-2xl border-2 border-transparent hover:border-[#dcaeb0] transition">
              <h3 className="text-2xl font-black text-[#dcaeb0] mb-4">Color Principal</h3>
              <p className="text-[#8b7f78] leading-relaxed">
                PANTONE 64-2 C • CMYK 0, 32, 16, 15 • RGB 220, 174, 176 • Web #dcaeb0
              </p>
            </div>
            <div className="bg-white/90 backdrop-blur-sm p-10 rounded-2xl border-2 border-transparent hover:border-[#dcaeb0] transition">
              <h3 className="text-2xl font-black text-[#dcaeb0] mb-4">Identidad Visual</h3>
              <p className="text-[#8b7f78] leading-relaxed">
                Integración, Glamour, Feminidad, Transformación, Confianza, Autenticidad en cada aplicación.
              </p>
            </div>
            <div className="bg-white/90 backdrop-blur-sm p-10 rounded-2xl border-2 border-transparent hover:border-[#dcaeb0] transition">
              <h3 className="text-2xl font-black text-[#dcaeb0] mb-4">Aplicación</h3>
              <p className="text-[#8b7f78] leading-relaxed">
                Desde papelería hasta espacios, vehículos y digital. Una sola identidad, infinitas expresiones.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
