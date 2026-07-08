'use client';

import { useState } from 'react';

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    evento: '',
    mensaje: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí irá la integración con formulario real
    console.log('Formulario:', formData);
    alert('Gracias por tu interés. Nos contactaremos pronto.');
    setFormData({ nombre: '', email: '', telefono: '', evento: '', mensaje: '' });
  };

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Hero */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#dcaeb0]/15 via-[#dcaeb0]/5 to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-7xl md:text-8xl font-black text-[#2a2724] mb-8 tracking-tight">
            Agenda tu <span className="text-[#dcaeb0]">Transformación</span>
          </h1>
          <p className="text-2xl text-[#8b7f78] max-w-3xl mx-auto leading-relaxed">
            Estamos aquí para ayudarte a brillar y vivir tu mejor versión
          </p>
        </div>
      </section>

      {/* Contacto */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Información */}
            <div>
              <h2 className="text-5xl font-black text-[#2a2724] mb-16 tracking-tight">
                Contáctanos <span className="text-[#dcaeb0]">Ahora</span>
              </h2>

              <div className="space-y-8 mb-16">
                <a href="https://wa.me/555641316934" className="group block">
                  <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border-2 border-transparent hover:border-[#dcaeb0] shadow-lg hover:shadow-xl transition duration-300">
                    <h3 className="font-black text-[#2a2724] mb-3 text-xl">WhatsApp</h3>
                    <p className="text-[#dcaeb0] font-bold text-lg group-hover:translate-x-2 transition">
                      +52 556 413 1634 →
                    </p>
                    <p className="text-sm text-[#8b7f78] mt-2">Mensajes rápidos y directos</p>
                  </div>
                </a>

                <a href="https://instagram.com/babidibu.mex" className="group block">
                  <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border-2 border-transparent hover:border-[#dcaeb0] shadow-lg hover:shadow-xl transition duration-300">
                    <h3 className="font-black text-[#2a2724] mb-3 text-xl">Instagram</h3>
                    <p className="text-[#dcaeb0] font-bold text-lg group-hover:translate-x-2 transition">
                      @babidibu.mex →
                    </p>
                    <p className="text-sm text-[#8b7f78] mt-2">Síguenos para inspiración</p>
                  </div>
                </a>

                <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border-2 border-[#ede8e5]">
                  <h3 className="font-black text-[#2a2724] mb-3 text-xl">Email</h3>
                  <p className="text-[#8b7f78]">hola@babidibu.mx <span className="text-sm">(próximamente)</span></p>
                </div>

                <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border-2 border-[#ede8e5]">
                  <h3 className="font-black text-[#2a2724] mb-3 text-xl">Ubicación</h3>
                  <p className="text-[#8b7f78]">CDMX, México</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#dcaeb0]/20 to-[#c9a581]/10 p-10 rounded-2xl border-2 border-[#dcaeb0]/30">
                <h3 className="font-black text-[#2a2724] mb-4 text-lg">💡 Recomendación</h3>
                <p className="text-[#8b7f78] leading-relaxed font-medium">
                  Para consultas rápidas, contáctanos por WhatsApp. Preferimos que agendes con al menos 2 semanas de anticipación para garantizar tu mejor disponibilidad.
                </p>
              </div>
            </div>

            {/* Formulario */}
            <div className="bg-white/90 backdrop-blur-sm p-14 rounded-3xl shadow-xl border-2 border-[#ede8e5]">
              <h2 className="text-4xl font-black text-[#2a2724] mb-10 tracking-tight">
                Envíanos un <span className="text-[#dcaeb0]">Mensaje</span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-bold text-[#2a2724] mb-3">Nombre</label>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3 border-2 border-[#ede8e5] rounded-xl focus:border-[#dcaeb0] focus:outline-none transition bg-white/50"
                    placeholder="Tu nombre"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#2a2724] mb-3">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3 border-2 border-[#ede8e5] rounded-xl focus:border-[#dcaeb0] focus:outline-none transition bg-white/50"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#2a2724] mb-3">Teléfono</label>
                  <input
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    className="w-full px-5 py-3 border-2 border-[#ede8e5] rounded-xl focus:border-[#dcaeb0] focus:outline-none transition bg-white/50"
                    placeholder="+52"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#2a2724] mb-3">¿Cuál es tu evento?</label>
                  <select
                    name="evento"
                    value={formData.evento}
                    onChange={handleChange}
                    className="w-full px-5 py-3 border-2 border-[#ede8e5] rounded-xl focus:border-[#dcaeb0] focus:outline-none transition bg-white/50"
                  >
                    <option value="">Selecciona un evento</option>
                    <option value="boda">Boda</option>
                    <option value="xv">XV Años</option>
                    <option value="gala">Gala</option>
                    <option value="evento">Evento Corporativo</option>
                    <option value="sesion">Sesión de Fotos</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#2a2724] mb-3">Mensaje</label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-5 py-3 border-2 border-[#ede8e5] rounded-xl focus:border-[#dcaeb0] focus:outline-none transition resize-none bg-white/50"
                    placeholder="Cuéntanos sobre tu transformación..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#dcaeb0] to-[#a67577] hover:from-[#a67577] hover:to-[#8b6e6f] text-white font-black py-4 rounded-xl transition duration-300 transform hover:scale-105 shadow-lg text-lg"
                >
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
