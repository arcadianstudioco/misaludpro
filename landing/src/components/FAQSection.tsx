import FAQAccordion from './FAQAccordion';

export default function FAQSection() {
  const faqs = [
    {
      question: '¿Cuánto cuesta Mi Salud Pro?',
      answer:
        'Mi Salud Pro es completamente gratuita con todas las características principales incluidas. No hay paywall obligatorio. Ofrecemos opciones premium opcionales para funcionalidades avanzadas.',
    },
    {
      question: '¿Cómo funciona el escáner IA de comidas?',
      answer:
        'Simplemente toma una foto de tu comida y nuestra IA analiza automáticamente el contenido. Proporciona información detallada sobre calorías, macros, micros y te sugiere porciones más saludables.',
    },
    {
      question: '¿Puedo sincronizar mis datos con otros wearables?',
      answer:
        'Sí, Mi Salud Pro se integra con dispositivos populares como Apple Watch, Fitbit y otros wearables. Tus datos se sincronizan automáticamente para un seguimiento completo.',
    },
    {
      question: '¿Es segura mi información personal?',
      answer:
        'Utilizamos encriptación de nivel bancario para proteger todos tus datos. Cumplimos con GDPR y otras regulaciones de privacidad internacionales. Tu privacidad es nuestra prioridad.',
    },
    {
      question: '¿Puedo descargar mis datos?',
      answer:
        'Absolutamente. Puedes exportar todos tus datos en formato CSV o PDF en cualquier momento. Tienes total control y propiedad de tu información.',
    },
    {
      question: '¿Hay soporte al cliente?',
      answer:
        'Sí, ofrecemos soporte 24/7 a través de chat en la app, email y redes sociales. Nuestro equipo está siempre disponible para ayudarte.',
    },
    {
      question: '¿Funciona offline?',
      answer:
        'Las características principales funcionan offline. Los datos se sincronizan automáticamente cuando recuperas la conexión a internet.',
    },
    {
      question: '¿Qué sistemas operativos soporta?',
      answer:
        'Mi Salud Pro está disponible en iOS 14+ y Android 8+. También tenemos una versión web completa para acceder desde tu computadora.',
    },
  ];

  return (
    <section id="faq" className="py-20 sm:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Preguntas Frecuentes
          </h2>
          <p className="text-lg text-[#A8AFA8]">
            Resuelve tus dudas sobre Mi Salud Pro
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="rounded-2xl bg-[#0A0D0B]/50 border border-[#74D834]/10 overflow-hidden backdrop-blur-md">
          <div className="p-6 sm:p-8">
            {faqs.map((faq, idx) => (
              <FAQAccordion key={idx} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <p className="text-[#A8AFA8] mb-4">¿No encuentras lo que buscas?</p>
          <a
            href="mailto:support@misaludpro.com"
            className="inline-block px-8 py-3 bg-[#74D834]/10 border border-[#74D834]/50 text-[#74D834] rounded-lg font-semibold hover:bg-[#74D834]/20 hover:border-[#74D834] transition-all duration-200"
          >
            Contáctanos
          </a>
        </div>
      </div>
    </section>
  );
}
