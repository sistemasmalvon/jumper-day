/** Departamentos RRHH Pilar — cada uno con imagen y contenido propio. */

export const DEPARTMENTS = [
  {
    id: 'compras',
    name: 'Compras',
    color: '#38bdf8',
    image: '/departments/compras.webp',
    thumb: '/departments/thumbs/compras.webp',
    content: {
      icon: 'cheese',
      listIcon: 'check',
      title: 'Dehesa del Acuerdo',
      tagline: 'Queso Curado · Departamento de Compras · Afinado durante años de negociaciones',
      intro: [
        'Si Malvón fuera una cesta de Navidad, Compras sería un queso curado.',
        'Porque los buenos acuerdos, igual que los buenos quesos, no aparecen de un día para otro.',
        'Requieren experiencia, criterio y saber encontrar el equilibrio perfecto.',
      ],
      masters: {
        title: 'Los maestros queseros',
        lead: 'En Dehesa del Acuerdo conviven dos formas de maduración.',
      },
      roles: [
        {
          title: 'Curación en casa',
          lead: 'Años conociendo la receta, los ingredientes y cada rincón de Malvón.',
          items: [
            'Conocimiento del negocio',
            'Experiencia interna',
            'Relaciones consolidadas',
            'Memoria de la compañía',
          ],
        },
        {
          title: 'Curación de origen',
          lead: 'Experiencia adquirida en otras queserías antes de llegar a Malvón.',
          items: [
            'Nuevas perspectivas',
            'Experiencia sectorial',
            'Mejores prácticas',
            'Nuevas oportunidades',
          ],
        },
      ],
      ingredients: {
        title: 'Ingredientes',
        itemIcon: 'cheese',
        items: [
          'Proveedores de confianza',
          'Calidad contrastada',
          'Negociaciones inteligentes',
          'Capacidad de anticipación',
          'Mucho criterio',
        ],
      },
      tastingNotes: {
        title: 'Notas de cata',
        items: [
          { label: 'Entrada', text: '¿Hay margen para mejorar el precio?' },
          { label: 'Notas medias', text: '¿Y los plazos de entrega?' },
          { label: 'Final persistente', text: '¿Podemos tenerlo para ayer?' },
        ],
      },
      quality: {
        title: 'Sello de calidad',
        itemIcon: 'star',
        items: [
          'Selección limitada',
          'Afinado por especialistas',
          'Compatible con Finanzas',
          'Aprobado por Operaciones',
        ],
      },
      closing: {
        title: 'Mensaje del productor',
        icons: ['cheese'],
        paragraphs: [
          'Un buen acuerdo es como un buen queso curado.',
          'Lleva tiempo, requiere paciencia y mejora con la experiencia.',
          'Por suerte, en Compras saben bastante de ambas cosas.',
        ],
        signoff: 'Dehesa del Acuerdo · Queso Curado · Selección Especial Compras',
      },
    },
  },
  {
    id: 'expansion',
    name: 'Expansión',
    color: '#a78bfa',
    image: '/departments/expansion.webp',
    thumb: '/departments/thumbs/expansion.webp',
    content: {
      icon: 'wine',
      listIcon: 'check',
      title: 'La Parra Nómada',
      tagline: 'Blend Internacional · Selección Especial Expansión',
      intro: [
        'Si Malvón fuera una cesta de Navidad, Expansión sería una botella de vino blanco.',
        'Porque cada nuevo mercado aporta matices diferentes, pero el objetivo siempre es el mismo: que todos formen parte de la misma mezcla.',
        'Como ocurre con un buen vino, el secreto no está en una única uva, sino en encontrar el equilibrio perfecto entre todas ellas.',
      ],
      roles: [
        {
          title: 'Director de Expansión',
          nickname: 'El enólogo jefe',
          lead: 'Selecciona los mejores terrenos, identifica oportunidades y decide dónde plantar la próxima viña.',
          items: [
            'Estrategia de crecimiento',
            'Desarrollo internacional',
            'Búsqueda de oportunidades',
            'Nuevos mercados',
            'Aperturas',
          ],
        },
        {
          title: 'Equipo de Expansión',
          nickname: 'La bodega',
          lead: 'Transforma las oportunidades en realidad. Porque encontrar el mercado adecuado es importante. Conseguir que una apertura suceda lo es todavía más.',
          items: [
            'Búsqueda de ubicaciones',
            'Aperturas nacionales e internacionales',
            'Desarrollo de negocio',
            'Relación con franquiciados y partners',
            'Implantación de la marca',
          ],
        },
      ],
      blend: {
        title: 'Composición del Blend',
        lead: 'Elaborado con una cuidada selección de variedades procedentes de:',
        items: [
          { text: 'España', icon: 'flagEs' },
          { text: 'Portugal', icon: 'flagPt' },
          { text: 'Francia', icon: 'flagFr' },
          { text: 'Estados Unidos', icon: 'flagUs' },
          { text: 'Canadá', icon: 'flagCa' },
        ],
      },
      future: {
        title: 'Añadas futuras',
        lead: 'Actualmente en proceso de maduración:',
        itemIcon: 'grapes',
        items: ['Próximos mercados'],
        paragraphs: [
          'Porque la expansión, igual que un gran vino, nunca termina de elaborarse.',
          'Siempre hay una nueva cosecha esperando.',
        ],
      },
      tastingNotes: {
        title: 'Notas de cata',
        items: [
          { label: 'Entrada', text: 'Fresca con aroma a nuevas aperturas.', icon: 'apple' },
          { label: 'Matices', text: 'Internacionales.', icon: 'globe' },
          { label: 'Final', text: 'Largo con recuerdos de nuevos mercados.', icon: 'plane' },
          { label: 'Persistencia', text: 'Elegante de locales todavía por descubrir.', icon: 'store' },
        ],
      },
      pairing: {
        title: 'Maridaje recomendado',
        lead: 'Perfecto para acompañar:',
        items: [
          'Nuevas aperturas',
          'Firmas de franquicia',
          'Viajes de prospección',
          'Mercados por conquistar',
        ],
      },
      quality: {
        title: 'Sello de calidad',
        items: [
          'Blend internacional',
          'Selección limitada',
          'Elaborado con visión de futuro',
          'Apto para cruzar fronteras',
        ],
        itemIcon: 'star',
      },
      closing: {
        title: 'Mensaje de la bodega',
        icons: ['wine', 'globe', 'plane'],
        paragraphs: [
          'Algunas marcas crecen abriendo más tiendas.',
          'Otras crecen llegando más lejos.',
          'Este vino está elaborado con las uvas de los países donde Malvón ya ha echado raíces y con la ilusión de todas aquellas que todavía están por incorporarse al coupage.',
          'Porque los mejores blends siempre admiten una variedad más.',
        ],
        signoff: 'La Parra Nómada · Blend Internacional · Selección Especial Expansión',
      },
    },
  },
  {
    id: 'finanzas',
    name: 'Finanzas',
    color: '#fbbf24',
    image: '/departments/finanzas.webp',
    thumb: '/departments/thumbs/finanzas.webp',
    content: {
      icon: 'ticket',
      listIcon: 'check',
      title: 'Departamento de Finanzas',
      tagline: 'Los guardianes de que todo cuadre',
      intro: [
        'Si Malvón fuera una cesta de Navidad, Finanzas sería el décimo de lotería.',
        'No porque reparta millones, sino porque detrás de cada apertura, cada empanada y cada proyecto hay alguien asegurándose de que los números cierren.',
        'Mientras otros departamentos hacen crecer el negocio, Finanzas se encarga de que el crecimiento sea sostenible.',
      ],
      roles: [
        {
          title: 'Director Financiero',
          nickname: 'El Gordo de Navidad',
          lead: 'Porque en Finanzas el valor nunca se mide por el volumen. Marca el rumbo, toma las decisiones y vela por la salud financiera de la compañía.',
          items: [
            'Estrategia financiera',
            'Supervisión global',
            'Visión de negocio',
            'Planificación y crecimiento sostenible',
          ],
        },
        {
          title: 'Controller',
          nickname: 'El número premiado',
          lead: 'Comprueba que todo cuadre. Detecta desviaciones antes de que se conviertan en problemas y transforma los datos en información para tomar decisiones.',
          items: [
            'Presupuestos',
            'Análisis financiero',
            'Reporting',
            'Control de gestión',
            'Seguimiento de resultados',
          ],
        },
        {
          title: 'Administración',
          nickname: 'Las terminaciones ganadoras',
          lead: 'El trabajo diario que hace posible que todo funcione. Gestiona la documentación, registra la actividad de la compañía y convierte cientos de movimientos en información fiable.',
          items: [
            'Facturas',
            'Contabilidad',
            'Conciliaciones',
            'Gestión administrativa',
            'Procesos financieros',
          ],
        },
        {
          title: 'Tesorería',
          nickname: 'El reintegro que todos quieren',
          lead: 'Se asegura de que el dinero llegue donde tiene que llegar y cuando tiene que llegar. Porque una empresa puede tener beneficios, pero también necesita liquidez.',
          items: [
            'Pagos',
            'Cobros',
            'Gestión de tesorería',
            'Relación bancaria',
            'Planificación de caja',
          ],
        },
      ],
      prize: {
        title: 'Premio Starordinario',
        icon: 'party',
        text: 'Cierre de mes al primer intento',
      },
      curiosities: {
        title: 'Curiosidades del Sorteo',
        items: [
          'Probabilidad de recibir una factura perfecta a la primera: reducida.',
          'Probabilidad de que Finanzas detecte cualquier error: muy elevada.',
          'Probabilidad de que alguien consulte el presupuesto antes de gastar: seguimos trabajando en ello.',
        ],
      },
      closing: {
        title: 'Mensaje Final',
        paragraphs: [
          'Como ocurre con la Lotería de Navidad, pocos piensan en ella todos los días.',
          'Pero cuando llega el momento importante, todos esperan que esté ahí.',
          'Porque detrás de cada apertura, cada proyecto y cada empanada vendida, siempre hay alguien haciendo que los números cuadren.',
        ],
        signoff: 'Departamento de Finanzas · Empanadas Malvón',
        icons: ['money', 'tree'],
      },
    },
  },
  {
    id: 'it',
    name: 'IT',
    color: '#60a5fa',
    image: '/departments/it.webp',
    thumb: '/departments/thumbs/it.webp',
    content: {
      icon: 'laptop',
      listIcon: 'check',
      title: 'Reiniciard®',
      tagline: 'Edición 2.0 · Ahora con trocitos crujientes de IA y sabor a cookies aceptadas sin leer',
      intro: [
        'Si Malvón fuera una cesta de Navidad, IT sería el turrón.',
        'Porque está presente en todas partes, todo el mundo lo utiliza y solo se acuerdan de él cuando falta.',
        'Detrás de cada tienda abierta, cada pedido enviado y cada equipo conectado, siempre hay alguien asegurándose de que todo funcione.',
      ],
      roles: [
        {
          title: 'Los maestros turroneros',
          lead: 'El equipo de IT trabaja entre bastidores para que la tecnología acompañe el crecimiento de Malvón.',
          items: [
            'Soporte técnico',
            'Infraestructura',
            'Equipos y dispositivos',
            'Aplicaciones',
            'Seguridad',
            'Automatización',
            'Innovación tecnológica',
          ],
        },
      ],
      ingredients: {
        title: 'Ingredientes',
        items: [
          'Soporte técnico',
          'Infraestructura',
          'Aplicaciones',
          'Contraseñas olvidadas',
          'Trocitos crujientes de IA',
          'Aroma natural a cookies aceptadas automáticamente',
        ],
      },
      formula: {
        title: 'Fórmula mejorada',
        lead: 'Ahora con:',
        itemIcon: 'sparkles',
        items: [
          'IA integrada',
          'Más automatización',
          'Menos tareas repetitivas',
          'Mayor capacidad para responder la misma pregunta varias veces al día',
          'Nuevo sabor a cookies aceptadas sin leer',
        ],
      },
      usage: {
        title: 'Modo de empleo',
        steps: [
          'Encienda el sistema.',
          'Si funciona, disfrútelo.',
          'Si no funciona...',
        ],
        highlight: 'REINICIE Y VUELVA A INTENTARLO',
      },
      compatibility: {
        title: 'Compatibilidad',
        items: [
          'Fábrica',
          'Tiendas',
          'Oficina',
          'Usuarios que olvidan la contraseña',
          'Usuarios que afirman haber reiniciado cuando claramente no lo han hecho',
        ],
      },
      nutrition: {
        title: 'Información nutricional',
        lead: 'Por cada 100 g:',
        items: [
          '25% automatización',
          '20% paciencia',
          '15% nube',
          '10% incidencias resueltas',
          '30% cookies aceptadas sin leer',
        ],
      },
      warnings: {
        title: 'Advertencias',
        lead: 'Puede contener trazas de:',
        items: [
          'ventanas emergentes cerradas demasiado rápido',
          '"He leído y acepto"',
          'actualizaciones pendientes',
          'contraseñas anotadas en post-it',
        ],
      },
      faq: {
        title: 'Preguntas frecuentes',
        items: [
          {
            q: '¿Qué pasa si el turrón deja de funcionar?',
            a: 'Reinícielo.',
          },
          {
            q: '¿Y si sigue sin funcionar?',
            a: 'Reinícielo otra vez.',
          },
          {
            q: '¿Y si continúa sin funcionar?',
            a: 'Abra incidencia.',
          },
        ],
      },
      certifications: {
        title: 'Certificaciones',
        itemIcon: 'star',
        items: [
          'Cloud Ready',
          'Copilot Enhanced',
          'IA Included',
          'Reinicio Garantizado',
          'Sabor a cookies aceptadas sin leer',
        ],
      },
      quality: {
        title: 'Sello de calidad',
        items: [
          'El 90% de los problemas desaparecen después de reiniciar.',
          'El otro 10% desaparece después de llamar a IT.',
        ],
      },
      closing: {
        title: 'Mensaje del fabricante',
        paragraphs: [
          'Puede que no siempre veas a IT.',
          'Pero IT está detrás de muchas más cosas de las que imaginas.',
          'Y cuando algo deja de funcionar...',
          'Ya sabes lo que hay que hacer.',
        ],
        highlight: 'REINICIE Y VUELVA A INTENTARLO.',
        signoff:
          'Reiniciard® · Turrón Edición 2.0 con trocitos crujientes de IA y sabor a cookies aceptadas sin leer',
        icons: ['laptop', 'chocolate', 'cookie', 'robot'],
      },
    },
  },
  {
    id: 'marketing',
    name: 'Marketing',
    color: '#c084fc',
    image: '/departments/marketing.webp',
    thumb: '/departments/thumbs/marketing.webp',
    content: {
      icon: 'chocolate',
      listIcon: 'check',
      title: 'Bombones Marketing Collection: Los Angelitos',
      tagline: 'El surtido que hace irresistible la marca',
      intro: [
        'Si Malvón fuera una cesta de Navidad, Marketing sería la caja de bombones.',
        'Porque detrás de cada empanada que se vende, de cada nueva apertura y de cada persona que descubre la marca por primera vez, hay un equipo que trabaja para que la experiencia sea memorable.',
        'Cada bombón tiene una receta distinta. Cada campaña también.',
      ],
      roles: [
        {
          title: 'Directora de Marketing',
          nickname: 'La bombonera levantina de edición limitada',
          lead: 'Diseña la estrategia, marca el rumbo y consigue que cada ingrediente tenga sentido dentro de la receta.',
          items: [
            'Estrategia de marca',
            'Posicionamiento',
            'Visión global',
            'Desarrollo de negocio',
          ],
        },
        {
          title: 'Equipo de Marketing',
          nickname: 'El surtido gourmet',
          lead: 'Un equipo de especialistas que convierte las ideas en realidad y hace posible que la marca siga creciendo dentro y fuera de nuestras tiendas.',
          items: [
            'Comunicación',
            'Diseño',
            'Campañas',
            'Redes sociales',
            'Contenido',
            'Experiencia de marca',
          ],
        },
      ],
      secret: {
        title: 'El ingrediente secreto',
        paragraphs: [
          'Conseguir que una empanada sea deliciosa es fundamental.',
          'Conseguir que la recuerden, la recomienden y la busquen de nuevo es parte de la receta de Marketing.',
        ],
      },
      specialty: {
        title: 'Especialidad de la casa',
        itemIcon: 'dumpling',
        items: [
          'Transformar empanadas en experiencias.',
          'Transformar clientes en embajadores.',
          'Transformar aperturas en historias que merecen ser compartidas.',
        ],
      },
      international: {
        title: 'Colección Internacional',
        paragraphs: [
          'Al igual que una caja de bombones viaja y se comparte, la marca Malvón sigue llegando cada vez más lejos.',
          'Nuevas aperturas, nuevos mercados y nuevas personas descubriendo que una empanada argentina puede convertirse en mucho más que una comida.',
        ],
        items: [
          'Crecimiento de marca',
          'Expansión comercial',
          'Visibilidad internacional',
          'Reconocimiento de marca',
        ],
      },
      prize: {
        title: 'Edición Especial',
        icon: 'chocolate',
        text: 'Bombones rellenos de creatividad, estrategia y alguna que otra petición urgente para ayer.',
      },
      closing: {
        title: 'Mensaje Final',
        paragraphs: [
          'Los bombones conquistan por dentro, pero primero entran por los ojos.',
          'Con las empanadas ocurre lo mismo.',
          'Marketing se encarga de que la primera impresión sea tan buena que la segunda sea inevitable.',
        ],
        signoff: 'Departamento de Marketing · Empanadas Malvón',
        icons: ['chocolate', 'dumpling', 'sparkles'],
      },
    },
  },
  {
    id: 'operaciones',
    name: 'Operaciones',
    color: '#34d399',
    image: '/departments/operaciones.webp',
    thumb: '/departments/thumbs/operaciones.webp',
    content: {
      icon: 'dumpling',
      listIcon: 'check',
      title: 'Selección Operaciones',
      tagline: 'La caja que hace que todo llegue caliente y a tiempo',
      intro: [
        'Si Malvón fuera una cesta de Navidad, Operaciones sería una caja de empanadas.',
        'Porque es el departamento que consigue que todo funcione, que las tiendas abran, que los pedidos salgan, que los clientes queden satisfechos y que la experiencia sea la misma en cualquier punto de venta.',
        'Una caja, muchas variedades. Un departamento, muchas especialidades.',
      ],
      assortmentLead: {
        title: 'Nuestro surtido especial',
      },
      roles: [
        {
          title: 'Empanada Dirección',
          icon: 'dumpling',
          nickname: 'La receta original',
          lead: 'Puede que no la veas todos los días, pero está detrás de todo el menú. Define prioridades, toma decisiones y marca el rumbo.',
          items: ['Estrategia', 'Coordinación', 'Visión global'],
        },
        {
          title: 'Empanada de Datos',
          icon: 'chart',
          nickname: 'Ingredientes medidos al gramo',
          lead: 'Porque detrás de cada decisión hay números. Y detrás de esos números siempre hay alguien analizándolos.',
          items: ['KPIs', 'Análisis', 'Reporting', 'Mejora continua'],
        },
        {
          title: 'Empanada Delivery',
          icon: 'scooter',
          nickname: 'Recién salida del horno',
          lead: 'Especialmente diseñada para llegar donde haga falta.',
          items: [
            'Plataformas',
            'Logística',
            'Experiencia de entrega',
            'Seguimiento operacional',
          ],
        },
        {
          title: 'Empanada Formación',
          icon: 'graduation',
          nickname: 'La receta que se transmite',
          lead: 'Porque ninguna empanada sale igual de bien si nadie enseña cómo hacerla.',
          items: [
            'Onboarding',
            'Formación continua',
            'Procedimientos',
            'Estándares operativos',
          ],
        },
        {
          title: 'Empanada Soporte',
          icon: 'store',
          nickname: 'La favorita de las tiendas',
          lead: 'Disponible cuando surge una duda. Y también cuando surgen diez a la vez.',
          items: [
            'Soporte a tiendas',
            'Soporte al cliente',
            'Resolución de incidencias',
            'Acompañamiento operativo',
          ],
        },
        {
          title: 'Empanada Catering',
          icon: 'party',
          nickname: 'Formato familiar',
          lead: 'Pensada para grandes ocasiones.',
          items: [
            'Eventos',
            'Producción especial',
            'Coordinación logística',
            'Experiencias de marca',
          ],
        },
        {
          title: 'Empanada District Manager',
          icon: 'map',
          nickname: 'La receta viajera',
          lead: 'Recorre más tiendas que ninguna otra variedad. Siempre comprobando que la experiencia sea la misma en todas partes.',
          items: [
            'Seguimiento de tiendas',
            'Acompañamiento de equipos',
            'Cumplimiento de estándares',
            'Desarrollo operativo',
          ],
        },
        {
          title: 'Empanada Mantenimiento',
          icon: 'wrench',
          nickname: 'Crujiente por fuera, imprescindible por dentro',
          lead: 'No suele ser protagonista. Hasta que deja de estar.',
          items: [
            'Reparaciones',
            'Preventivo',
            'Correctivo',
            'Infraestructuras',
            'Equipamiento',
          ],
        },
      ],
      nutrition: {
        title: 'Información nutricional',
        lead: 'Por cada 100 g de Operaciones:',
        items: [
          '30% coordinación',
          '20% organización',
          '15% resolución de problemas',
          '15% planificación',
          '10% llamadas inesperadas',
          '10% milagros operativos',
        ],
      },
      closing: {
        title: 'Mensaje del obrador',
        paragraphs: [
          'Las mejores empanadas no dependen de un único ingrediente.',
          'Lo importante es que todas las recetas trabajen juntas.',
          'Exactamente igual que en Operaciones.',
        ],
        signoff: 'Selección Operaciones Malvón',
        icon: 'dumpling',
        note: 'La caja que hace que todo funcione.',
      },
    },
  },
  {
    id: 'rrhh',
    name: 'RRHH',
    color: '#fb7185',
    image: '/departments/rrhh.webp',
    thumb: '/departments/thumbs/rrhh.webp',
    content: {
      icon: 'meat',
      listIcon: 'check',
      title: 'Gran Reserva Talento',
      tagline: 'Capital Humano y Talento · Curado lentamente para dar lo mejor de sí',
      intro: [
        'Si Malvón fuera una cesta de Navidad, Capital Humano y Talento sería el jamón.',
        'Porque detrás de cada loncha hay mucho tiempo, dedicación y trabajo que no siempre se ve, pero que marca la diferencia.',
      ],
      roles: [
        {
          title: 'Director de Capital Humano y Talento',
          nickname: 'El maestro jamonero',
          lead: 'Selecciona las piezas, define el proceso y se asegura de que el resultado final esté a la altura de la casa.',
          items: [
            'Estrategia de personas',
            'Organización',
            'Cultura corporativa',
            'Desarrollo del talento',
          ],
        },
        {
          title: 'El equipo de Capital Humano y Talento',
          nickname: 'Los cortadores expertos',
          lead: 'Preparan cada pieza para que llegue a su mejor versión. Porque gestionar personas no consiste en hacer una sola cosa, sino en acompañarlas durante todo el recorrido.',
          items: [
            'Selección',
            'Formación',
            'Administración laboral',
            'Desarrollo',
            'Comunicación interna',
            'Bienestar',
          ],
        },
      ],
      curations: {
        title: 'Tres curaciones, una misma pieza',
        items: [
          {
            title: 'Fábrica',
            icon: 'factory',
            text: 'Donde todo empieza. Seleccionando, incorporando y acompañando a quienes hacen posible la producción diaria.',
          },
          {
            title: 'Tiendas',
            icon: 'dumpling',
            text: 'El corte más fino y exigente. Con cientos de personas representando la marca cada día frente al cliente.',
          },
          {
            title: 'Oficina',
            icon: 'building',
            text: 'La parte que conecta y coordina el conjunto. Asegurando que cada área disponga de las personas, herramientas y apoyo necesarios para seguir creciendo.',
          },
        ],
      },
      tasting: {
        title: 'Notas de cata',
        items: [
          'Aroma a entrevistas de última hora.',
          'Matices de convenios colectivos.',
          'Toques de formación continua.',
          'Final persistente de nóminas en fecha.',
        ],
      },
      pairing: {
        title: 'Maridaje recomendado',
        itemIcon: 'wine',
        items: [
          'Managers con dudas.',
          'Tiendas con incidencias.',
          'Equipos en crecimiento.',
          'Personas con ganas de desarrollarse.',
        ],
      },
      closing: {
        title: 'Mensaje del fabricante',
        paragraphs: [
          'Un buen jamón no se improvisa.',
          'Se selecciona, se cuida y se deja madurar.',
          'Con las personas ocurre exactamente lo mismo.',
        ],
        signoff: 'Gran Reserva Talento · Capital Humano y Talento · Empanadas Malvón',
        icons: ['meat', 'sparkles'],
        note: 'Puede contener trazas de paciencia. Muchas trazas de paciencia.',
      },
    },
  },
  {
    id: 'socios',
    name: 'Socios',
    color: '#8e0800',
    image: '/departments/socios.webp',
    thumb: '/departments/thumbs/socios.webp',
    content: {
      icon: 'wine',
      listIcon: 'check',
      title: 'Tres Cepas',
      tagline: 'Gran Reserva Fundadores · Producción ilimitada',
      intro: [
        'Si Malvón fuera una cesta de Navidad, los socios serían un Gran Reserva.',
        'No porque sean los más antiguos, sino porque son quienes han dedicado más tiempo a madurar este proyecto.',
        'Como ocurre con los grandes vinos, lo que hoy se ve es el resultado de muchos años de trabajo silencioso.',
      ],
      coupage: {
        title: 'El coupage',
        items: [
          {
            title: 'Cepa de la visión',
            icon: 'grapes',
            text: 'La capacidad de imaginar una marca cuando todavía no existía. De ver una oportunidad donde otros solo veían una idea.',
          },
          {
            title: 'Cepa de la perseverancia',
            icon: 'grapes',
            text: 'La convicción de seguir adelante cosecha tras cosecha. Porque las grandes marcas no se construyen en una sola vendimia.',
          },
          {
            title: 'Cepa del crecimiento',
            icon: 'grapes',
            text: 'La habilidad de convertir una primera tienda en un proyecto capaz de cruzar fronteras sin perder su esencia.',
          },
        ],
      },
      aging: {
        title: 'Crianza',
        lead: 'Madurado lentamente durante años de:',
        items: [
          'Aperturas',
          'Decisiones difíciles',
          'Aprendizajes',
          'Equipos',
          'Franquicias',
          'Millones de empanadas compartidas',
        ],
      },
      tastingNotes: {
        title: 'Notas de cata',
        items: [
          {
            label: 'Vista',
            text: 'Color intenso con matices de crecimiento sostenido.',
          },
          {
            label: 'Nariz',
            text: 'Aromas de iniciativa, visión de largo plazo y algún que otro riesgo bien asumido.',
          },
          {
            label: 'Boca',
            text: 'Entrada firme, evolución constante y un final largo que sigue dejando espacio para nuevas cosechas.',
          },
        ],
      },
      production: {
        title: 'Producción ilimitada',
        paragraphs: [
          'A diferencia de otros Grandes Reserva, esta edición no tiene un número cerrado de botellas.',
          'Cada nueva tienda, cada nuevo equipo y cada nuevo país añade una nota a la cosecha.',
          'Porque la historia sigue escribiéndose.',
        ],
      },
      pairing: {
        title: 'Maridaje recomendado',
        items: [
          { text: 'Nuevas aperturas', icon: 'dumpling' },
          { text: 'Nuevos mercados', icon: 'globe' },
          { text: 'Nuevos socios', icon: 'handshake' },
          { text: 'Nuevos proyectos', icon: 'rocket' },
          { text: 'Nuevos retos', icon: 'chartUp' },
        ],
      },
      certifications: {
        title: 'Certificaciones',
        itemIcon: 'star',
        items: [
          'Añada 2017',
          'Producción ilimitada',
          'Crianza continua',
          'Apto para cruzar fronteras',
        ],
      },
      closing: {
        title: 'Mensaje de la bodega',
        paragraphs: [
          'Los vinos jóvenes tienen entusiasmo.',
          'Los Grandes Reserva tienen historia.',
          'Este vino está elaborado con años de trabajo, decisiones valientes y la convicción de que una buena empanada podía llegar mucho más lejos de lo que parecía.',
          'Y, como cualquier gran proyecto, sigue mejorando con el tiempo.',
        ],
        signoff: 'Tres Cepas · Gran Reserva Fundadores · Añada 2017 · Producción ilimitada',
        icon: 'wine',
        icons: ['wine', 'dumpling', 'globe'],
        note: 'Porque las mejores añadas todavía están por llegar.',
      },
    },
  }
]

export function getDepartmentById(id) {
  return DEPARTMENTS.find((d) => d.id === id) ?? null
}
