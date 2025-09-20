'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Carousel from '../components/Carousel';

export default function Home() {
  const [modal, setModal] = useState<null | string>(null);

  const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

  return (
    <main className="font-sans text-gray-900">
      {/* Header */}
      <header className="fixed w-full bg-white shadow-md z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6 md:px-8">
          <h1 className="text-2xl font-bold text-blue-600">Leonardo Augusto</h1>
          <nav>
            <ul className="flex space-x-6 text-gray-700 font-medium">
              <li><a href="#sobre" className="hover:text-blue-600 transition">Sobre</a></li>
              <li><a href="#servicos" className="hover:text-blue-600 transition">Serviços</a></li>
              <li><a href="#projetos" className="hover:text-blue-600 transition">Projetos</a></li>
              <li><a href="#contato" className="hover:text-blue-600 transition">Contato</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex flex-col items-center justify-center text-center py-40 px-6 md:px-12 relative overflow-hidden">
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold mb-6 max-w-3xl leading-tight drop-shadow-lg"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.8 }}
        >
          Transformo ideias em landing pages que convertem
        </motion.h2>
        <motion.p
          className="text-lg md:text-xl mb-10 max-w-2xl drop-shadow-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Engenheiro de Software e Analista de Negócios, criando soluções digitais simples, eficientes e com ótima experiência do usuário.
        </motion.p>
        <motion.a
          href="#contato"
          className="bg-white text-blue-600 font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-transform"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Peça sua landing page
        </motion.a>
      </section>

      {/* Sobre Mim */}
      <motion.section id="sobre" className="py-24 px-6 max-w-5xl mx-auto text-center"
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}
      >
        <h3 className="text-3xl font-bold mb-8 text-gray-800">Sobre Mim</h3>
        <p className="text-lg mb-4 max-w-2xl mx-auto text-gray-600">
          Sou Leonardo Augusto, Engenheiro de Software e Analista de Requisitos/Negócios. Agora estou expandindo meu trabalho para criação de landing pages minimalistas e de alta conversão.
        </p>
        <p className="text-lg max-w-2xl mx-auto text-gray-600">
          Também estou desenvolvendo um projeto de software de controle de finanças para motoristas de aplicativos, unindo tecnologia, simplicidade e resultados.
        </p>
      </motion.section>

      {/* Serviços */}
      <section id="servicos" className="bg-gray-50 py-24 px-6">
        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Serviços</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { title: 'Landing Pages', desc: 'Criação de landing pages minimalistas, responsivas e focadas em conversão.' },
            { title: 'Consultoria em Requisitos', desc: 'Análise e documentação de requisitos para garantir que seu projeto atinja resultados reais.' },
            { title: 'Desenvolvimento Sob Medida', desc: 'Desenvolvimento de soluções digitais personalizadas, combinando design e tecnologia.' }
          ].map((s, i) => (
            <motion.div key={s.title} className="bg-white p-8 rounded-xl shadow hover:shadow-2xl transition text-center"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <h4 className="text-xl font-semibold mb-4">{s.title}</h4>
              <p className="text-gray-600">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projetos */}
<motion.section
  id="projetos"
  className="py-12 px-4 md:px-6 max-w-6xl mx-auto text-center"
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
>
  <h3 className="text-3xl font-bold mb-6 md:mb-8 text-gray-800">
    Projetos
  </h3>

  <div className="bg-white rounded-xl shadow p-4 md:p-6 hover:shadow-2xl transition">
    <h4 className="text-xl md:text-2xl font-bold mb-2 md:mb-4">
      Controle de Finanças para Motoristas
    </h4>
    <p className="text-gray-600 mb-4 md:mb-6 text-sm md:text-base">
      Software para motoristas de aplicativos, com gestão de ganhos, despesas e metas diárias de forma simples e intuitiva.
    </p>

    {/* Carousel menor e responsivo */}
    <div className="max-w-sm md:max-w-md mx-auto">
      <Carousel
        images={['/images/home.png', '/images/historico.png', '/images/categoriacusto.png']}
        altTexts={['Tela Home', 'Tela Histórico', 'Tela Categoria de Custo']}
        autoScrollInterval={4000}
      />
    </div>
  </div>
</motion.section>

      {/* Contato */}
      <motion.section id="contato" className="bg-blue-600 text-white py-24 px-6 text-center"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      >
        <h3 className="text-3xl font-bold mb-8">Contato</h3>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Quer contratar meus serviços ou saber mais sobre meus projetos? Entre em contato diretamente aqui!
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-6">
          <a href="mailto:leoaugusto1122@gmail.com" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 hover:scale-105 transition-transform">E-mail</a>
          <a href="https://www.linkedin.com/in/leonardo-augusto-147974191/" target="_blank" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 hover:scale-105 transition-transform">LinkedIn</a>
          <a href="https://www.instagram.com/itleo.a/" target="_blank" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 hover:scale-105 transition-transform">Instagram</a>
          <a href="https://wa.me/5544884594801" target="_blank" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 hover:scale-105 transition-transform">WhatsApp</a>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6">
        <p>© 2025 Leonardo Augusto. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}
