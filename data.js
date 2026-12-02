/**
 * ============================================================================
 * ARCHIVO DE CONTENIDO DEL PORTAFOLIO (EL ÚNICO QUE NECESITAS EDITAR)
 * ============================================================================
 *
 * Cómo usar este archivo:
 * 1. Reemplaza los textos de ejemplo con tu información real.
 * 2. Para agregar un nuevo caso de estudio, proyecto o experiencia,
 *    copia uno de los bloques `{ ... },` y pégalo dentro de la lista `[ ... ]`.
 * 3. Si todavía no tienes proyectos públicos, deja `publicProjects: []`
 *    y esa sección se ocultará automáticamente hasta que agregues uno.
 * 4. Coloca tu CV en formato PDF como `cv.pdf` en esta misma carpeta
 *    (o cambia `cvUrl` por un enlace externo, o déjalo en "" para ocultarlo).
 */

window.PORTFOLIO_DATA = {
  // --------------------------------------------------------------------------
  // 1. PERFIL PRINCIPAL (HERO Y CONTACTO)
  // --------------------------------------------------------------------------
  profile: {
    name: "Guillermo Aragón Arjona",
    role: "Backend Developer",
    subRole: "con experiencia Fullstack",
    location: "Mérida, Yucatán, México · Remoto / Híbrido",
    availability: {
      active: true, // true = muestra indicador verde | false = lo oculta
      label: "Disponible para nuevas oportunidades",
    },
    headline:
      "Diseño y construyo APIs confiables, sistemas eficientes y arquitecturas backend listas para producción.",
    bio: "Desarrollador Backend con experiencia en sistemas internos críticos, diseño de bases de datos, integraciones y desarrollo fullstack. Me enfoco en escribir código mantenible, resolver cuellos de botella reales y entregar software estable.",
    email: "guillermo.aragn@hotmail.com",
    cvUrl: "./CV___Guillermo_Aragon.pdf", // Pon tu archivo cv.pdf aquí, un link de Google Drive o "" para ocultar
    socials: [
      { name: "GitHub", url: "https://github.com/Aragui" },
      { name: "LinkedIn", url: "https://linkedin.com/in/aragui" },
      // Puedes agregar más enlaces así:
      // { name: "Blog", url: "https://tu-blog.com" },
    ],
    // 3 datos rápidos debajo del texto principal (puedes editarlos o dejar [])
    highlights: [
      { value: "+7 años", label: "Experiencia profesional" },
      { value: "Backend", label: "APIs, Bases de Datos & Arquitectura" },
      { value: "Fullstack", label: "Entrega punta a punta" },
    ],
  },

  // --------------------------------------------------------------------------
  // 2. CASOS DE ESTUDIO (PROYECTOS INTERNOS / CONFIDENCIALES)
  // --------------------------------------------------------------------------
  // Ideal para mostrar tu experiencia en empresas sin exponer código privado
  // ni datos sensibles. Al hacer clic en cada tarjeta se abre el detalle completo.
  caseStudies: [
    {
      id: "migracion-enrolamiento-knox",
      tag: "Caso de estudio · Backend & Cloud",
      period: "2022 – 2026",
      title: "Automatización de cambio de enrolamiento masivo hacia Samsung Knox",
      companyContext: "Macropay · Gestión de dispositivos financiados",
      summary:
        "Proceso programado en contenedores sobre AWS EKS disparado por EventBridge para migrar más de 100,000 dispositivos Samsung a Samsung Knox, resolviendo consistencia de fechas entre DB y contenedores.",
      impactHighlight: "+100,000 dispositivos migrados · Consistencia horaria",
      stack: ["TypeScript", "Docker", "AWS EKS", "AWS EventBridge", "Samsung Knox", "SQL"],
      details: {
        problem:
          "En la operación de dispositivos financiados se requería migrar de forma masiva los equipos Samsung hacia el control nativo de Samsung Knox para asegurar la correcta aplicación de políticas. El principal riesgo técnico era la coordinación con otros procesos programados que evaluaban el estatus de pago: cualquier desfase de fecha/hora podía provocar que un dispositivo al día fuera clasificado como adeudo y tomado por otro cron.",
        solution:
          "Se implementó el proceso de cambio de enrolamiento en TypeScript dentro de un contenedor Docker desplegado en AWS EKS, ejecutado de forma programada mediante AWS EventBridge, sincronizando con precisión el manejo de fechas y zonas horarias entre la base de datos y el contenedor.",
        architectureFlow: [
          { label: "AWS EventBridge", detail: "Disparador programado (cron)" },
          { label: "AWS EKS (Docker)", detail: "Proceso de switch (TypeScript)" },
          { label: "Base de Datos", detail: "Validación de fechas y estatus" },
          { label: "Samsung Knox", detail: "Cambio de enrolamiento" },
        ],
        decisions: [
          "Se usó AWS EventBridge como disparador programado para iniciar el servicio contenerizado en EKS sin acoplarlo a la aplicación principal.",
          "Se estandarizó el manejo de fechas y zonas horarias entre la base de datos y el contenedor en EKS para evitar falsos positivos en crons posteriores.",
          "Se mantuvo este flujo desacoplado de otros requerimientos operativos (como el panel de desenrolamiento masivo en .NET) para acotar el impacto ante fallos.",
        ],
        impact: [
          "Más de 100,000 dispositivos migrados hacia Samsung Knox de forma automatizada.",
          "Cero falsos positivos por desfase de fechas entre la base de datos y los contenedores en producción.",
          "Ejecución confiable y repetible en contenedores sobre AWS EKS.",
        ],
      },
    },
    {
      id: "modulo-rastreo-tiempo-real",
      tag: "Caso de estudio · Rendimiento & Legacy",
      period: "2021 – 2022",
      title: "Optimización de módulo de rastreo en tiempo real y armado de polilíneas",
      companyContext: "Lemonbyte · Geolocalización y rutas",
      summary:
        "Optimización del procesamiento de ubicaciones y armado de polilíneas sobre una infraestructura heredada en PHP antiguo y un VPS de capacidad muy reducida, logrando renderizar todo en menos de 5 segundos.",
      impactHighlight: "Renderizado completo en <5s sobre PHP legado y VPS limitado",
      stack: ["PHP", "Laravel", "Vue.js", "Linux VPS", "Mapas / Polilíneas"],
      details: {
        problem:
          "El módulo de rastreo operaba sobre una versión muy antigua de PHP alojada en un servidor VPS de capacidad muy reducida, sin posibilidad de cambiar la infraestructura base, lo que volvía costoso procesar y graficar las rutas en tiempo real.",
        solution:
          "Manteniendo la infraestructura existente en PHP antiguo y el mismo VPS, optimicé el procesamiento de coordenadas y el armado de las polilíneas para entregar los recorridos listos para su visualización en el mapa con Vue.js.",
        architectureFlow: [
          { label: "VPS (Recursos limitados)", detail: "Infraestructura existente en PHP antiguo" },
          { label: "Procesamiento optimizado", detail: "Armado eficiente de polilíneas" },
          { label: "Frontend (Vue.js)", detail: "Renderizado del mapa en tiempo real" },
          { label: "Resultado", detail: "Carga completa en <5 s" },
        ],
        decisions: [
          "Se trabajó sobre la infraestructura existente en PHP antiguo sin requerir una reescritura completa ni escalar el VPS.",
          "Se focalizó el esfuerzo en optimizar el procesamiento de datos y la construcción de las polilíneas antes de renderizarlas en el mapa.",
          "Se ajustó el flujo hacia Vue.js para desplegar las rutas en tiempo real de forma fluida con bajo consumo de recursos.",
        ],
        impact: [
          "Renderizado de toda la información de rastreo y polilíneas en menos de 5 segundos.",
          "Operación estable sin costos adicionales de infraestructura ni migración de servidor.",
          "Experiencia fluida de seguimiento de rutas en tiempo real sobre hardware limitado.",
        ],
      },
    },
    {
      id: "campanas-correo-masivo",
      tag: "Caso de estudio · Fullstack",
      period: "2019 – 2021",
      title: "Plataforma de envío masivo de campañas de correo electrónico",
      companyContext: "Buen Código · Optimización de costos",
      summary:
        "Alternativa propia a Mailchimp integrando la API de Twilio, procesamiento de archivos CSV en lotes de 1,000 correos en VPS y gestión visual en React.",
      impactHighlight: "Hasta 10,000 correos por campaña · Menor costo operativo",
      stack: ["JavaScript", "React", "Firebase", "Twilio API", "Linux VPS"],
      details: {
        problem:
          "El uso de Mailchimp para las campañas masivas de correo electrónico representaba costos elevados. Se necesitaba una plataforma propia que redujera el gasto operativo sin perder facilidad de uso para gestionar las campañas.",
        solution:
          "Construimos una solución consumiendo directamente la API de Twilio para enviar el cuerpo del correo a cada destinatario a un costo mucho más ajustado. Un servidor VPS ligero recibía la carga masiva desde archivos CSV, dividía las direcciones en lotes (bulks) de 1,000 registros y encolaba los envíos hacia Twilio, mientras el frontend en React agrupaba los correos en tarjetas estilo Trello.",
        architectureFlow: [
          { label: "Frontend (React)", detail: "Tarjetas estilo Trello + carga CSV" },
          { label: "Servidor VPS", detail: "Lectura CSV y lotes de 1,000" },
          { label: "Cola de envíos", detail: "Despacho progresivo por bulks" },
          { label: "API de Twilio", detail: "Envío de correos a destinatarios" },
        ],
        decisions: [
          "Se reemplazó Mailchimp por consumo directo de la API de Twilio para reducir costos pagando únicamente por el envío.",
          "Se partió la carga CSV en lotes de 1,000 direcciones con encolamiento en el VPS para mantener estabilidad y evitar saturación en campañas grandes.",
          "Se organizó la interfaz en React en tarjetas tipo Trello para facilitar la agrupación y gestión visual de los correos.",
        ],
        impact: [
          "Reducción importante de costos operativos frente a Mailchimp.",
          "Envío estable de campañas de hasta 10,000 correos desde un VPS ligero.",
          "Operación ágil para gestionar campañas masivas mediante archivos CSV e interfaz visual.",
        ],
      },
    },
  ],

  // --------------------------------------------------------------------------
  // 3. PROYECTOS PÚBLICOS / OPEN SOURCE (GITHUB)
  // --------------------------------------------------------------------------
  // Cuando crees tus propios proyectos públicos, agrégalos aquí.
  // Si todavía no tienes ninguno listo, puedes dejar esta lista vacía: []
  publicProjects: [
    // Cuando publiques un proyecto propio en GitHub, descomenta y llena este bloque:
    // {
    //   title: "Nombre de tu proyecto",
    //   status: "Open Source",
    //   summary: "Descripción corta del problema que resuelve.",
    //   stack: ["TypeScript", "NestJS", "PostgreSQL", "Docker"],
    //   features: [
    //     "Documentación interactiva OpenAPI / Swagger",
    //     "Tests unitarios y de integración",
    //     "Entorno reproducible con Docker Compose",
    //   ],
    //   repoUrl: "https://github.com/Aragui/tu-repositorio",
    //   demoUrl: "",
    // },
  ],

  // --------------------------------------------------------------------------
  // 4. EXPERIENCIA LABORAL
  // --------------------------------------------------------------------------
  experience: [
    {
      role: "Backend Developer / Tech Lead",
      company: "Macropay",
      period: "Septiembre 2022 – Noviembre 2026",
      location: "Mérida, Yucatán",
      summary:
        "Liderazgo técnico y desarrollo de servicios backend, arquitecturas orientadas a eventos e integraciones críticas para productos digitales de alto volumen (app móvil, e-commerce y plataformas internas).",
      achievements: [
        "Lideré un equipo multidisciplinario de 8 desarrolladores (backend y mobile) en el desarrollo y evolución de la app de Macropay (NestJS, TypeScript, SQL, Kotlin, Swift), superando 1 millón de descargas.",
        "Lideré el desarrollo y optimización del e-commerce de Macropay (Next.js, TypeScript, AWS Lambda, Docker), mejorando su estabilidad y rendimiento e impulsando un incremento del 60% en ventas.",
        "Desarrollé el proceso de cambio de enrolamiento masivo con Samsung Knox (TypeScript, AWS EKS, EventBridge, Docker), superando los 100,000 dispositivos migrados, además del flujo de desenrolamiento masivo en el panel administrativo (.NET Framework).",
        "Implementé integraciones críticas de negocio: pasarelas de pago web y móvil (OpenPay, Conekta), conciliación contable automatizada con SAP y rastreo de guías con la API de Estafeta, reduciendo la carga operativa y consultas manuales a soporte.",
        "Desarrollé y estabilicé plataformas internas en AWS, incluyendo los portales de Fondo de Ahorro (React, Express, Docker, S3, KMS), Línea de Confianza (React, Express, AWS Lambda) y el servicio de lista blanca de promociones (JavaScript, MongoDB).",
      ],
      stack: [
        "TypeScript",
        "NestJS",
        "Node.js / Express",
        "Next.js / React",
        ".NET Framework",
        "SQL",
        "MongoDB",
        "AWS (EKS, Lambda, EventBridge, S3, KMS)",
        "Docker",
        "OpenPay / Conekta",
        "SAP",
      ],
    },
    {
      role: "Fullstack Developer",
      company: "Lemonbyte",
      period: "Marzo 2021 – Septiembre 2022",
      location: "Mérida, Yucatán",
      summary:
        "Desarrollo punta a punta de plataformas web y móviles, servicios transaccionales, integraciones de pago y módulos de geolocalización en tiempo real.",
      achievements: [
        "Desarrollé la plataforma web y servicios backend para la comercialización de planes vacacionales (Node.js, Express, JavaScript), integrando el flujo completo de cobro con tarjeta de crédito y débito mediante OpenPay.",
        "Implementé un módulo de mapas con rastreo en tiempo real y trazado dinámico de rutas mediante polilíneas (Laravel, PHP, Vue.js).",
        "Diseñé y construí un módulo CMS a medida para la gestión autónoma de contenido de la plataforma (Next.js, JavaScript).",
        "Desarrollé la aplicación móvil multiplataforma integrada con los servicios de la plataforma (Dart, Flutter).",
      ],
      stack: [
        "JavaScript",
        "Node.js / Express",
        "Next.js",
        "PHP / Laravel",
        "Vue.js",
        "Dart / Flutter",
        "OpenPay",
      ],
    },
    {
      role: "Junior Fullstack Developer",
      company: "Buen Código",
      period: "Agosto 2019 – Marzo 2021",
      location: "Remoto",
      summary:
        "Desarrollo fullstack de plataformas web a medida con Firebase y soluciones e-commerce para distintos clientes en modalidad remota.",
      achievements: [
        "Desarrollé una plataforma web para la gestión y envío masivo de campañas de correo electrónico (React, Firebase, Twilio API).",
        "Desarrollé una plataforma tipo directorio web para buscar y contactar negocios relacionados con mascotas (Firebase, JavaScript).",
        "Creé plugins y extensiones personalizadas para Shopify y WordPress, ampliando su funcionalidad nativa según requerimientos de cada cliente.",
        "Desarrollé plantillas HTML/CSS responsivas e implementé nuevos módulos en tiendas e-commerce en producción, mejorando la experiencia de usuario.",
      ],
      stack: ["JavaScript", "React", "Firebase", "Twilio API", "HTML5", "CSS3", "Shopify", "WordPress"],
    },
    // Para agregar un empleo anterior, copia el bloque `{ ... },` de arriba y pégalo aquí.
  ],

  // --------------------------------------------------------------------------
  // 5. STACK TÉCNICO (AGRUPADO POR CATEGORÍA)
  // --------------------------------------------------------------------------
  // Agrega o quita las tecnologías que realmente manejas.
  skills: [
    {
      category: "Lenguajes",
      items: ["TypeScript", "JavaScript", "SQL", "C#", "PHP", "Dart"],
    },
    {
      category: "Backend & Arquitectura",
      items: [
        "NestJS",
        "Node.js",
        "Express",
        ".NET Framework",
        "Laravel",
        "REST APIs",
        "Webhooks",
        "Microservicios",
        "Event-Driven Architecture",
        "TDD",
        "Apache Kafka (en aprendizaje)",
      ],
    },
    {
      category: "Cloud & Infraestructura",
      items: [
        "AWS EKS",
        "AWS Lambda",
        "AWS EventBridge",
        "AWS S3",
        "AWS KMS",
        "AWS EC2",
        "AWS RDS",
        "Firebase",
        "Docker",
        "CI/CD",
        "Linux",
        "Git / GitHub",
      ],
    },
    {
      category: "Bases de Datos",
      items: [
        "PostgreSQL",
        "SQL Server",
        "MySQL",
        "MongoDB",
        "Firebase",
        "Modelado de datos",
      ],
    },
    {
      category: "Integraciones & Terceros",
      items: [
        "OpenPay",
        "Conekta",
        "Stripe",
        "SAP",
        "Samsung Knox",
        "Twilio API",
        "API Estafeta",
        "Shopify / WordPress",
      ],
    },
    {
      category: "Frontend & Mobile (Fullstack)",
      items: ["Next.js", "React", "Vue.js", "Flutter", "HTML5 & CSS3"],
    },
  ],

  // Texto corto del pie de página
  footerNote: "Construido como sitio estático ligero y rápido.",
};
