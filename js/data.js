/* =============================================
   HIGHWISH — PRODUCT DATA
   Reemplaza img: null con la ruta real cuando
   tengas las fotos: img: 'assets/images/nombre.jpg'

   PRECIOS en COP (pesos colombianos)
   ============================================= */

const BRAND_INFO = {
  casio: {
    id: 'casio',
    name: 'CASIO',
    tagline: 'Precision Since 1946',
    color: '#1e5aff',
    watches: 4,
    description: 'Fundada en Japón en 1946, Casio revolucionó la industria relojera con su filosofía de ingeniería de precisión. Cada reloj Casio es el resultado de décadas de innovación tecnológica y un compromiso inquebrantable con la calidad.',
    page: 'brand-casio.html',
    timeline: [
      { year: 1946, title: 'Fundación de Casio', text: 'Tadao Kashio funda Casio Computer Co. en Tokio, Japón, con una visión revolucionaria para la ingeniería de consumo.' },
      { year: 1974, title: 'Primer Reloj Casio', text: 'Lanzamiento del Casiotron, el primer reloj digital de la marca con calendario automático, que cambió la industria para siempre.' },
      { year: 1983, title: 'Nace el G-Shock', text: 'El ingeniero Kikuo Ibe crea el legendario G-Shock DW-5000C, el reloj más resistente jamás fabricado hasta ese momento.' },
      { year: 1993, title: 'Serie Edifice', text: 'Casio lanza la línea Edifice para el hombre de negocios moderno, combinando elegancia y tecnología avanzada.' },
      { year: 2010, title: 'Era Solar y Bluetooth', text: 'Casio introduce relojes con conectividad Bluetooth y energía solar, marcando una nueva era en la relojería inteligente.' },
    ]
  },
  curren: {
    id: 'curren',
    name: 'CURREN',
    tagline: 'Elegance Redefined',
    color: '#c9a96e',
    watches: 2,
    description: 'Curren es sinónimo de elegancia accesible. Nacida de la filosofía de que el lujo no debe ser exclusivo, esta marca ha conquistado mercados en más de 80 países con diseños que rivalizan con las mejores casas relojeras del mundo.',
    page: 'brand-curren.html',
    timeline: [
      { year: 2006, title: 'Fundación de Curren', text: 'Curren nace en China con la misión de democratizar el reloj de lujo, haciendo accesible el buen gusto a todos.' },
      { year: 2010, title: 'Expansión Global', text: 'La marca expande su presencia a más de 40 países, ganando reconocimiento por su relación calidad-precio excepcional.' },
      { year: 2014, title: 'Colección Premium', text: 'Lanzamiento de la primera línea Premium con materiales de alta gama y movimientos de precisión suizos.' },
      { year: 2018, title: 'Diseño Premiado', text: 'Curren recibe su primer reconocimiento internacional de diseño por la colección Business Luxury Edition.' },
      { year: 2022, title: 'Nueva Era Minimalista', text: 'La marca reinventa su identidad visual con una colección minimalista que combina tradición y modernidad.' },
    ]
  },
  gforce: {
    id: 'gforce',
    name: 'G-FORCE',
    tagline: 'Built for the Bold',
    color: '#32cd32',
    watches: 2,
    description: 'G-Force nació de la necesidad de un reloj que pudiera resistir cualquier aventura. Inspirada en la aviación militar y los deportes extremos, cada reloj G-Force es una declaración de carácter para quienes viven sin límites.',
    page: 'brand-gforce.html',
    timeline: [
      { year: 2008, title: 'Origen Militar', text: 'G-Force nace inspirada en los instrumentos de medición utilizados en aviación militar, donde la precisión puede salvar vidas.' },
      { year: 2011, title: 'Primer Sport Watch', text: 'Lanzamiento del modelo Pro-1 Tactical, diseñado para fuerzas especiales y aventureros extremos.' },
      { year: 2015, title: 'Colección Urban', text: 'G-Force se adapta al mercado urbano con la colección Commander, llevando el espíritu táctico a la ciudad.' },
      { year: 2019, title: 'Tecnología Híbrida', text: 'Introducción de la plataforma Hybrid Digital-Analog, fusionando lo mejor de ambos mundos en un solo reloj.' },
      { year: 2023, title: 'Phantom Series', text: 'La línea Phantom lleva el diseño stealth a su máxima expresión, con materiales de grado aeroespacial.' },
    ]
  }
};

// Formateador de precios COP: 229900 → "$229.900"
function fmtCOP(n) {
  return '$' + n.toLocaleString('es-CO');
}

const WATCHES = [
  /* ===== CASIO (3 relojes) ===== */
  {
    id: 2,
    slug: 'casio-f91wm-7a',
    brand: 'casio',
    brandName: 'CASIO',
    model: 'F-91WM-7A',
    name: 'Casio F-91WM-7A',
    subtitle: 'Ícono Digital Clásico — Blanco',
    price: 179900,
    originalPrice: null,
    currency: '$',
    rating: 4.9,
    ratingCount: 348,
    badge: 'Ícono',
    badgeStyle: '',
    inStock: true,
    img: 'assets/images/casio-f91wm-7a.png',
    images: [
      'assets/images/casio-f91wm-7a.png',
      'assets/images/casio-f91wm-7a-2.png',
      'assets/images/casio-f91wm-7a-3.png',
      'assets/images/casio-f91wm-7a-4.png',
    ],
    description: 'El Casio F-91WM-7A es más que un reloj: es un símbolo cultural. Desde su lanzamiento, el F-91W se convirtió en el reloj digital más reconocido del mundo. Esta variante en blanco combina el diseño original que marcó una generación con las funciones esenciales que lo hicieron legendario. Ultra-liviano, duradero y con una batería que dura hasta 7 años, es el compañero perfecto para quienes valoran lo simple hecho extraordinariamente bien.',
    features: [
      { icon: 'fa-stopwatch', title: 'Cronómetro', text: '1/100 seg, hasta 24 horas' },
      { icon: 'fa-bell', title: 'Alarma diaria', text: 'Con función de repetición' },
      { icon: 'fa-lightbulb', title: 'Backlight LED', text: 'Visibilidad nocturna completa' },
      { icon: 'fa-battery-full', title: 'Batería 7 años', text: 'CR2016 de larga duración' },
    ],
    specs: {
      'Movimiento': 'Cuarzo digital Casio',
      'Caja': 'Resina / ABS',
      'Color': 'Blanco total',
      'Diámetro': '38.2 mm',
      'Grosor': '8.5 mm',
      'Correa': 'Resina blanca',
      'Cierre': 'Hebilla estándar',
      'Cristal': 'Mineral',
      'Resistencia agua': '30 metros / 3 ATM',
      'Funciones': 'Hora, fecha/día, cronómetro, alarma, backlight',
      'Batería': 'CR2016 — ~7 años',
      'Peso': '21 g (ultra-ligero)',
    },
    warranty: '6 meses de garantía',
    category: 'sport',
    ratingBreakdown: { 5: 84, 4: 11, 3: 3, 2: 1, 1: 1 },
    reviews: [
      { id: 1, author: 'Sebastián R.', initials: 'SR', rating: 5, date: 'Hace 3 días', text: 'El clásico de los clásicos. Lo tengo hace 2 años y funciona perfectamente. Es tan liviano que olvidas que lo llevas. La batería dura años.', verified: true },
      { id: 2, author: 'Miguel A.', initials: 'MA', rating: 5, date: 'Hace 1 semana', text: 'Compré el blanco y es increíble. Se ve moderno y fresco. Para alguien que busca un reloj funcional sin complicaciones, este es el campeón.', verified: true },
      { id: 3, author: 'Fernando G.', initials: 'FG', rating: 5, date: 'Hace 1 mes', text: 'Reloj de culto. Simple, resistente, y confiable. El blanco se ve genial. Ya llevo tres F-91W en mi vida y todos han durado años.', verified: false },
    ],
    related: [1, 3, 4]
  },
  {
    id: 3,
    slug: 'casio-w218hm-5b',
    brand: 'casio',
    brandName: 'CASIO',
    model: 'W-218HM-5B',
    name: 'Casio W-218HM-5B',
    subtitle: 'Digital Sport — Azul Deportivo',
    price: 179900,
    originalPrice: null,
    currency: '$',
    rating: 4.6,
    ratingCount: 89,
    badge: null,
    badgeStyle: '',
    inStock: true,
    hidden: true,
    img: null, // → 'assets/images/casio-w218hm-5b.jpg'
    description: 'El Casio W-218HM-5B es el reloj deportivo que lo tiene todo sin costar una fortuna. Con su resistente caja de resina azul, este reloj digital Casio ofrece dual time para quien viaja o tiene contactos en otras zonas horarias, junto con cronómetro de precisión, alarma programable y una batería de 5 años que lo convierte en un compañero sin preocupaciones. Ideal para deporte, aventura o uso diario intenso.',
    features: [
      { icon: 'fa-globe', title: 'Dual Time', text: 'Dos zonas horarias simultáneas' },
      { icon: 'fa-water', title: 'Resistencia al agua', text: '50 metros / 5 ATM' },
      { icon: 'fa-stopwatch', title: 'Cronómetro', text: 'Medición hasta 24 horas' },
      { icon: 'fa-battery-full', title: 'Batería 5 años', text: 'Sin preocupaciones diarias' },
    ],
    specs: {
      'Movimiento': 'Cuarzo digital Casio',
      'Caja': 'Resina azul',
      'Diámetro': '43.5 mm',
      'Grosor': '11.2 mm',
      'Correa': 'Resina azul',
      'Cristal': 'Mineral',
      'Resistencia agua': '50 metros / 5 ATM',
      'Funciones': 'Dual time, cronómetro, alarma, backlight, fecha/día',
      'Batería': '~5 años',
      'Peso': '42 g',
    },
    warranty: '6 meses de garantía',
    category: 'sport',
    ratingBreakdown: { 5: 58, 4: 27, 3: 10, 2: 3, 1: 2 },
    reviews: [
      { id: 1, author: 'Ricardo H.', initials: 'RH', rating: 5, date: 'Hace 1 semana', text: 'Excelente para ciclismo y running. El dual time me sirve mucho por trabajo. La batería dura años y el precio es justo para lo que ofrece.', verified: true },
      { id: 2, author: 'Camilo B.', initials: 'CB', rating: 4, date: 'Hace 3 semanas', text: 'Muy buen reloj deportivo. Liviano, resistente al agua y fácil de manejar. El azul se ve fresco y moderno. Lo recomiendo para uso activo.', verified: true },
    ],
    related: [1, 2, 4]
  },
  {
    id: 4,
    slug: 'casio-ca53wf-8b',
    brand: 'casio',
    brandName: 'CASIO',
    model: 'CA-53WF-8B',
    name: 'Casio CA-53WF-8B',
    subtitle: 'Calculadora Digital — Edición Retro',
    price: 179900,
    originalPrice: null,
    currency: '$',
    rating: 4.8,
    ratingCount: 67,
    badge: 'Retro Cool',
    badgeStyle: 'card-badge-new',
    inStock: true,
    img: 'assets/images/casio-ca53wf-8b.png',
    images: [
      'assets/images/casio-ca53wf-8b.png',
      'assets/images/casio-ca53wf-8b-2.png',
      'assets/images/casio-ca53wf-8b-3.png',
      'assets/images/casio-ca53wf-8b-4.png',
      'assets/images/casio-ca53wf-8b-5.png',
    ],
    description: 'El Casio CA-53WF-8B es la versión moderna del reloj calculadora más icónico de la historia. Inspirado en el legendario CA-53W que cautivó a los años 80 y 90, mantiene la personalidad retro que lo hizo famoso. Con 8 dígitos de calculadora integrada, cronómetro y alarma, es el reloj preferido de quienes disfrutan la nostalgia con tecnología actual. Un símbolo de estilo, nerd-chic y originalidad.',
    features: [
      { icon: 'fa-calculator', title: 'Calculadora 8 dígitos', text: '4 operaciones básicas integradas' },
      { icon: 'fa-clock', title: 'Retro moderno', text: 'Diseño icónico años 80 actualizado' },
      { icon: 'fa-stopwatch', title: 'Multifuncional', text: 'Cronómetro, alarma y calendario' },
      { icon: 'fa-water', title: 'Resistencia al agua', text: '30 metros / 3 ATM' },
    ],
    specs: {
      'Movimiento': 'Cuarzo digital Casio',
      'Caja': 'Resina gris',
      'Diámetro': '38.4 mm',
      'Grosor': '9.3 mm',
      'Correa': 'Resina gris',
      'Cristal': 'Mineral',
      'Resistencia agua': '30 metros / 3 ATM',
      'Calculadora': '8 dígitos, 4 funciones + memoria',
      'Funciones': 'Calculadora, hora, cronómetro, alarma, fecha',
      'Peso': '27 g',
    },
    warranty: '6 meses de garantía',
    category: 'sport',
    ratingBreakdown: { 5: 72, 4: 18, 3: 7, 2: 2, 1: 1 },
    reviews: [
      { id: 1, author: 'Juan C.', initials: 'JC', rating: 5, date: 'Hace 4 días', text: 'Me encanta la combinación de retro y moderno. La calculadora funciona sorprendentemente bien y el diseño llama mucha la atención. Muy original.', verified: true },
      { id: 2, author: 'Pablo S.', initials: 'PS', rating: 5, date: 'Hace 2 semanas', text: 'Compré el blanco y todos me preguntan qué reloj es. El diseño retro lo hace único. Ideal para quien quiere diferenciarse. Muy buen producto.', verified: true },
      { id: 3, author: 'David L.', initials: 'DL', rating: 4, date: 'Hace 1 mes', text: 'Reloj original y divertido. La calculadora realmente funciona. Perfecto para regalar a alguien que aprecia los gadgets retro-tech.', verified: false },
    ],
    related: [1, 2, 5]
  },

  /* ===== CURREN (2 relojes) ===== */
  {
    id: 5,
    slug: 'curren-acero-crono',
    brand: 'curren',
    brandName: 'CURREN',
    model: 'Cronógrafo Acero',
    name: 'Curren Cronógrafo Acero',
    subtitle: 'Cronógrafo Premium — Brazalete de Acero',
    price: 189900,
    originalPrice: null,
    currency: '$',
    rating: 4.7,
    ratingCount: 93,
    badge: 'Agotado',
    badgeStyle: 'card-badge-sale',
    inStock: false,
    img: 'assets/images/curren-acero-crono.png',
    images: [
      'assets/images/curren-acero-crono.png',
      'assets/images/curren-acero-crono-2.png',
      'assets/images/curren-acero-crono-3.png',
      'assets/images/curren-acero-crono-4.png',
    ],
    description: 'El Curren Cronógrafo Acero es la prueba definitiva de que el lujo no necesita un precio exorbitante. Con su robusto brazalete de acero inoxidable, su dial multifunción de estilo cronógrafo y su acabado premium en cada detalle, este reloj rivaliza visualmente con piezas que cuestan diez veces más. Perfecto para quien quiere impresionar en cada reunión sin vacilar la billetera.',
    features: [
      { icon: 'fa-link', title: 'Brazalete de acero', text: 'Acero inoxidable 316L pulido' },
      { icon: 'fa-stopwatch', title: 'Estilo cronógrafo', text: 'Sub-diales decorativos premium' },
      { icon: 'fa-gem', title: 'Cristal mineral', text: 'Anti-arañazos endurecido' },
      { icon: 'fa-shield', title: 'Resistente', text: '30 metros — resistente diario' },
    ],
    specs: {
      'Movimiento': 'Cuarzo japonés de precisión',
      'Caja': 'Acero inoxidable 316L',
      'Diámetro': '44 mm',
      'Grosor': '11 mm',
      'Correa': 'Acero inoxidable',
      'Cierre': 'Mariposa con seguro doble',
      'Cristal': 'Mineral endurecido',
      'Resistencia agua': '30 metros / 3 ATM',
      'Funciones': 'Hora, fecha, subdiales decorativos',
    },
    warranty: '6 meses de garantía',
    category: 'dress',
    ratingBreakdown: { 5: 68, 4: 20, 3: 8, 2: 2, 1: 2 },
    reviews: [
      { id: 1, author: 'Valentina M.', initials: 'VM', rating: 5, date: 'Hace 5 días', text: 'Lo compré para mi esposo y quedó enamorado. El acabado de acero es impresionante y se ve muy costoso. La gente siempre pregunta qué marca es.', verified: true },
      { id: 2, author: 'Tomás E.', initials: 'TE', rating: 5, date: 'Hace 2 semanas', text: 'Reloj elegante para el trabajo. Los sub-diales le dan un aspecto de reloj de miles. Por este precio es una increíble relación valor-precio.', verified: true },
      { id: 3, author: 'Marco A.', initials: 'MA', rating: 4, date: 'Hace 1 mes', text: 'Muy buen reloj. El brazalete de acero se siente sólido. El ajuste del tamaño fue fácil. Ideal para ocasiones formales y casuales por igual.', verified: false },
    ],
    related: [6, 1, 4]
  },
  {
    id: 6,
    slug: 'curren-cuero-crono',
    brand: 'curren',
    brandName: 'CURREN',
    model: 'Cronógrafo Cuero',
    name: 'Curren Cronógrafo Cuero',
    subtitle: 'Cronógrafo Clásico — Correa de Cuero',
    price: 179900,
    originalPrice: null,
    currency: '$',
    rating: 4.6,
    ratingCount: 78,
    badge: null,
    badgeStyle: '',
    inStock: true,
    img: 'assets/images/curren-cuero-crono.png',
    images: [
      'assets/images/curren-cuero-crono.png',
      'assets/images/curren-cuero-crono-2.png',
      'assets/images/curren-cuero-crono-3.png',
      'assets/images/curren-cuero-crono-4.png',
    ],
    description: 'El Curren Cronógrafo Cuero combina la elegancia atemporal de una correa de cuero genuino con el diseño sofisticado de los grandes cronógrafos. El contraste entre el cuero café y la caja de acero crea una armonía visual que funciona igual de bien con traje que con ropa casual. Para el hombre que entiende que los accesorios hablan por él.',
    features: [
      { icon: 'fa-gem', title: 'Cuero genuino', text: 'Correa de cuero café texturizado' },
      { icon: 'fa-circle', title: 'Dial elegante', text: 'Diseño cronógrafo con subdiales' },
      { icon: 'fa-shield', title: 'Caja de acero', text: 'Acero inoxidable pulido premium' },
      { icon: 'fa-water', title: 'Resistente', text: '30 metros — uso cotidiano' },
    ],
    specs: {
      'Movimiento': 'Cuarzo japonés',
      'Caja': 'Acero inoxidable',
      'Diámetro': '42 mm',
      'Grosor': '10.5 mm',
      'Correa': 'Cuero genuino café',
      'Cierre': 'Hebilla de acero inoxidable',
      'Cristal': 'Mineral',
      'Resistencia agua': '30 metros / 3 ATM',
      'Funciones': 'Hora, fecha, subdiales decorativos',
    },
    warranty: '6 meses de garantía',
    category: 'dress',
    ratingBreakdown: { 5: 55, 4: 28, 3: 12, 2: 3, 1: 2 },
    reviews: [
      { id: 1, author: 'Andrea C.', initials: 'AC', rating: 5, date: 'Hace 1 semana', text: 'Me lo regalé y es una joya. El cuero café con la caja plateada es una combinación perfecta. Muy elegante para el trabajo y para salir.', verified: true },
      { id: 2, author: 'Natalia R.', initials: 'NR', rating: 4, date: 'Hace 3 semanas', text: 'Buen reloj, se ve muy clásico y sofisticado. El cuero es de buena calidad. Le doy 4 porque esperaba que la correa fuera un poco más ancha.', verified: false },
    ],
    related: [5, 1, 4]
  },

  /* ===== G-FORCE (2 modelos, 2 unidades) ===== */
  {
    id: 7,
    slug: 'gforce-digital',
    brand: 'gforce',
    brandName: 'G-FORCE',
    model: 'GF Digital',
    name: 'G-Force Digital',
    subtitle: 'Reloj Digital Sport — Multifunción',
    price: 189900,
    originalPrice: null,
    currency: '$',
    rating: 4.5,
    ratingCount: 134,
    badge: null,
    badgeStyle: '',
    inStock: true,
    img: 'assets/images/gforce-digital.png',
    images: [
      'assets/images/gforce-digital.png',
      'assets/images/gforce-digital-2.png',
      'assets/images/gforce-digital-3.png',
      'assets/images/gforce-digital-4.png',
    ],
    description: 'El G-Force Digital es para quien quiere todas las funciones de un reloj deportivo de primera línea sin gastar de más. Con su robusto diseño, pantalla digital de alta legibilidad y resistencia al agua, es el compañero ideal para el gimnasio, el parque, la montaña o simplemente el día a día. Funcionalidad al máximo, precio al mínimo.',
    features: [
      { icon: 'fa-stopwatch', title: 'Cronómetro', text: 'Precisión deportiva completa' },
      { icon: 'fa-bell', title: 'Alarma múltiple', text: 'Varios recordatorios programables' },
      { icon: 'fa-water', title: 'Resistente al agua', text: 'Apto para piscina y lluvia' },
      { icon: 'fa-lightbulb', title: 'Backlight', text: 'Visibilidad en oscuridad total' },
    ],
    specs: {
      'Movimiento': 'Cuarzo digital',
      'Caja': 'Resina ABS reforzada',
      'Diámetro': '48 mm',
      'Grosor': '14 mm',
      'Correa': 'Resina deportiva',
      'Cristal': 'Mineral',
      'Resistencia agua': '50 metros / 5 ATM',
      'Funciones': 'Hora, fecha, cronómetro, alarma, backlight, cuenta regresiva',
    },
    warranty: '6 meses de garantía',
    category: 'sport',
    ratingBreakdown: { 5: 55, 4: 28, 3: 12, 2: 3, 1: 2 },
    reviews: [
      { id: 1, author: 'Alejandro T.', initials: 'AT', rating: 5, date: 'Hace 5 días', text: 'Lo uso en el gym todos los días. Resistente, funcional y con buena pantalla. El precio es imbatible para lo que ofrece. Muy recomendado.', verified: true },
      { id: 2, author: 'Roberto M.', initials: 'RM', rating: 4, date: 'Hace 2 semanas', text: 'Buen reloj deportivo. Cumple perfectamente con cronómetro y alarma. La resistencia al agua está comprobada, lo he llevado a la piscina sin problema.', verified: true },
      { id: 3, author: 'Diego F.', initials: 'DF', rating: 5, date: 'Hace 1 mes', text: 'Excelente relación calidad-precio. Es resistente, tiene buena visibilidad y las funciones son fáciles de usar. Para alguien activo es perfecto.', verified: true },
    ],
    related: [8, 1, 2]
  },
  {
    id: 8,
    slug: 'gforce-a5',
    brand: 'gforce',
    brandName: 'G-FORCE',
    model: 'GF A5',
    name: 'G-Force A5',
    subtitle: 'Sport Digital Compacto — Última Unidad',
    price: 99900,
    originalPrice: null,
    currency: '$',
    rating: 4.6,
    ratingCount: 57,
    badge: 'Última Unidad',
    badgeStyle: 'card-badge-sale',
    inStock: true,
    img: 'assets/images/gforce-a5.jpg',
    images: [
      'assets/images/gforce-a5.jpg',
      'assets/images/gforce-a5-2.jpg',
    ],
    description: 'El G-Force A5 es el reloj sport compacto que demuestra que lo pequeño puede tener mucho carácter. Diseñado para quienes prefieren un perfil más discreto sin sacrificar durabilidad ni funcionalidad, el A5 se adapta igual de bien a una muñeca delicada que a un lifestyle activo. Queda solo 1 unidad disponible — es el momento de hacerlo tuyo antes de que se agote.',
    features: [
      { icon: 'fa-compress', title: 'Perfil compacto', text: 'Tamaño ideal para cualquier muñeca' },
      { icon: 'fa-stopwatch', title: 'Cronómetro', text: 'Medición de tiempos precisa' },
      { icon: 'fa-water', title: 'Resistente al agua', text: 'Uso diario y deportivo' },
      { icon: 'fa-bolt', title: 'Stock limitado', text: 'Solo 1 unidad disponible' },
    ],
    specs: {
      'Movimiento': 'Cuarzo digital',
      'Caja': 'Resina ABS',
      'Diámetro': '40 mm (compacto)',
      'Grosor': '11 mm',
      'Correa': 'Resina suave',
      'Cristal': 'Mineral',
      'Resistencia agua': '30 metros / 3 ATM',
      'Funciones': 'Hora, fecha, cronómetro, alarma, backlight',
      'Stock disponible': '1 unidad',
    },
    warranty: '6 meses de garantía',
    category: 'sport',
    ratingBreakdown: { 5: 60, 4: 25, 3: 10, 2: 3, 1: 2 },
    reviews: [
      { id: 1, author: 'Hernán V.', initials: 'HV', rating: 5, date: 'Hace 1 semana', text: 'Me gustó el tamaño compacto. No es tan grande como otros deportivos y eso lo hace más versátil. Para uso diario es perfecto.', verified: true },
      { id: 2, author: 'Esteban C.', initials: 'EC', rating: 4, date: 'Hace 3 semanas', text: 'Buen reloj para el precio. Ligero y con buenas funciones básicas. Ideal para quien busca algo simple, duradero y a buen costo.', verified: true },
    ],
    related: [7, 1, 2]
  }
];

// Helper: get watch by id
function getWatchById(id) {
  return WATCHES.find(w => w.id === parseInt(id));
}

// Helper: get watch by slug
function getWatchBySlug(slug) {
  return WATCHES.find(w => w.slug === slug);
}

// Helper: get watches by brand
function getWatchesByBrand(brand) {
  return WATCHES.filter(w => w.brand === brand && !w.hidden);
}

// Helper: render stars HTML
function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) html += '<i class="fa-solid fa-star star"></i>';
    else if (i - rating < 1) html += '<i class="fa-solid fa-star-half-stroke star"></i>';
    else html += '<i class="fa-regular fa-star star empty"></i>';
  }
  return html;
}

// Helper: get related watches
function getRelated(watch) {
  return watch.related.map(id => getWatchById(id)).filter(w => w && !w.hidden);
}
