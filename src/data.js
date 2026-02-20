// src/data.js
import img1 from './assets/img1.webp';
import img2 from './assets/img2.webp';
import img3 from './assets/img3.webp';
import img4 from './assets/img4.webp';
import img5 from './assets/img5.webp';
import imgAntiguedad from './assets/La Moda en la Antigüedad.jpeg';
import imgEdadMedia from './assets/La Moda en la Edad Media.jpeg';
import imgRenacimiento from './assets/El Renacimiento.jpeg';
import imgFrancia from './assets/Francia Impone Estilo.jpeg';
import imgGlamour from './assets/Glamour y Resiliencia.jpeg';

export const eras = [
  {
    id: 1,
    title: "La Moda en la Antigüedad: Orígenes de la Elegancia",
    subtitle: "Época donde vestirse era para sobrevivir y destacar",
    summary: "Descubre cómo las civilizaciones antiguas utilizaban la vestimenta no solo para sobrevivir, sino para marcar jerarquías y conectar con lo divino.",
    imagePlaceholder: imgAntiguedad,
    details: [
      "En civilizaciones como el Antiguo Egipto, la Antigua Grecia y el Imperio Romano, la vestimenta cumplía funciones prácticas, pero también sociales y religiosas.",
      "Las prendas eran simples: Túnicas, togas y vestidos de lino o lana. Sin embargo, el color, los accesorios y la calidad del tejido marcaban la diferencia entre clases sociales.",
      "¿Qué representaba la moda? Poder y jerarquía, conexión con lo divino, e identidad cultural. La moda era un símbolo visible de estatus y pertenencia."
    ]
  },
  {
    id: 2,
    title: "La Moda en la Edad Media: Entre Castillos y Reinos",
    subtitle: "Vestir según tu lugar en el mundo",
    summary: "Una era donde tu ropa definía tu estatus social. Desde los lujosos bordados de los nobles hasta la funcionalidad de los campesinos.",
    imagePlaceholder: imgEdadMedia,
    details: [
      "Durante la Edad Media, la sociedad estaba claramente dividida. La ropa no solo protegía del frío, sino que comunicaba el nivel social.",
      "Los nobles vestían telas pesadas, bordadas y de colores intensos, mientras que campesinos y trabajadores usaban prendas sencillas y funcionales.",
      "Consideraciones clave de la época: La Iglesia influía en la modestia del vestir, existían leyes que regulaban qué podía usar cada clase social, y la moda era sinónimo de privilegio. La vestimenta reflejaba orden, tradición y autoridad."
    ]
  },
  {
    id: 3,
    title: "El Renacimiento (1400–1600): El Arte de Vestir",
    subtitle: "Cuando la moda se convierte en expresión artística",
    summary: "Florencia y el auge del arte transformaron la moda en una expresión de belleza, riqueza e individualidad con prendas elaboradas.",
    imagePlaceholder: imgRenacimiento,
    details: [
      "El Renacimiento, iniciado en ciudades como Florencia, trajo una nueva visión del ser humano y del arte. Esto también transformó la moda.",
      "Las prendas se volvieron más elaboradas: mangas voluminosas, bordados detallados, terciopelo y seda. La ropa era una obra de arte.",
      "¿Qué buscaba la moda renacentista? Mostrar riqueza y poder, exaltar la belleza humana y destacar la individualidad. La elegancia se convirtió en un lenguaje visual."
    ]
  },
  {
    id: 4,
    title: "Siglos XVII y XVIII: Francia Impone Estilo",
    subtitle: "El lujo como símbolo de poder",
    summary: "La corte francesa de Luis XIV dicta las reglas con excesos, pelucas y corsés, convirtiendo la moda en un instrumento de poder político.",
    imagePlaceholder: imgFrancia, 
    details: [
      "Bajo el reinado de Luis XIV, Francia se posicionó como el epicentro mundial de la moda. La corte francesa dictaba tendencias.",
      "Pelucas voluminosas, corsés ajustados y vestidos con amplias estructuras dominaban la escena.",
      "La moda en esta etapa representaba exceso y sofisticación, control político a través de la imagen, y una diferenciación social extrema. Tras la Revolución Francesa, la moda se simplificó, reflejando ideales de igualdad y sobriedad."
    ]
  },
  {
    id: 5,
    title: "Revolución Industrial Siglo XIX (1800–1900)",
    subtitle: "De lo artesanal a lo industrial",
    summary: "La mecanización transforma la producción textil y nace la Alta Costura en París, marcando el inicio de la moda como industria global.",
    imagePlaceholder: img5,
    details: [
      "En el siglo XIX, la Revolución Industrial cambió todo. La producción textil se mecanizó y la ropa comenzó a fabricarse en mayor escala.",
      "En París surge la alta costura con diseñadores como Charles Frederick Worth, quien transformó el diseño en una profesión reconocida.",
      "Cambios importantes: Aparición de revistas de moda, consolidación de París como capital de la moda, y siluetas femeninas marcadas por el corsé. La moda se convirtió en industria."
    ]
  },
  {
    id: 6,
    title: "Principios de los Años 1920: Libertad y Modernidad",
    subtitle: "La mujer redefine su imagen",
    summary: "El estilo 'flapper' y la influencia de Coco Chanel liberan a la mujer de los corsés, simbolizando una nueva era de independencia y modernidad.",
    imagePlaceholder: img2,
    details: [
      "Después de la Primera Guerra Mundial, las mujeres comenzaron a cambiar su rol en la sociedad, y esto se reflejó en la moda.",
      "El estilo “flapper” rompió con los corsés y las siluetas rígidas. Diseñadoras como Coco Chanel impulsaron prendas más cómodas y minimalistas.",
      "La moda simbolizaba independencia femenina, juventud, rebeldía y modernidad. La ropa se volvió un símbolo de emancipación."
    ]
  },
  {
    id: 7,
    title: "1930–1950: Glamour y Resiliencia",
    subtitle: "De la pantalla plateada a la austeridad de la guerra",
    summary: "El glamour de Hollywood choca con la austeridad de la Segunda Guerra Mundial, dando paso al revolucionario 'New Look' de Dior que redefinió la feminidad.",
    imagePlaceholder: imgGlamour,
    details: [
      "Entre la Gran Depresión y la Segunda Guerra Mundial, la moda se adaptó a tiempos difíciles. Sin embargo, el cine de Hollywood mantuvo vivo el sueño del glamour con vestidos de satén y cortes al bies.",
      "Durante la guerra, la ropa se volvió utilitaria y austera debido al racionamiento. Las mujeres adoptaron pantalones y trajes sastres prácticos para trabajar.",
      "En 1947, Christian Dior lanzó el 'New Look', devolviendo el lujo con faldas amplias y cinturas de avispa, marcando el renacimiento de la alta costura y la feminidad clásica."
    ]
  },
  {
    id: 8,
    title: "1960–1970: Revolución Juvenil y Libertad",
    subtitle: "La moda como protesta y expresión",
    summary: "Minifaldas, estilo hippie y psicodelia: la moda se convierte en bandera de los movimientos sociales y la rebeldía juvenil.",
    imagePlaceholder: img3,
    details: [
      "Las décadas de los 60 y 70 estuvieron marcadas por movimientos sociales, música y libertad cultural.",
      "La minifalda, popularizada por Mary Quant, rompió esquemas tradicionales. Surgieron estilos hippies, psicodélicos y bohemios.",
      "La moda reflejaba rebeldía, igualdad y experimentación. La juventud se convirtió en protagonista de las tendencias."
    ]
  },
  {
    id: 9,
    title: "1980–1990: Exceso, Cultura Pop y Estilo Urbano",
    subtitle: "Más es más",
    summary: "Del exceso de los 80 al grunge de los 90. La cultura pop, la música y el estilo urbano definen una era de individualidad globalizada.",
    imagePlaceholder: img4,
    details: [
      "En los años 80, la moda era llamativa: hombreras grandes, colores intensos y accesorios extravagantes. Artistas como Madonna influenciaron fuertemente el estilo juvenil.",
      "En los 90, el minimalismo y el grunge tomaron fuerza, inspirados por bandas como Nirvana.",
      "La globalización y la cultura pop influyeron fuertemente en la moda. Características principales: Individualidad, influencia musical y cultura urbana. La moda se globalizó."
    ]
  },
  {
    id: 10,
    title: "Siglo XXI: Moda Digital, Inclusiva y Sostenible",
    subtitle: "Tendencias en tiempo real",
    summary: "Microtendencias digitales, sostenibilidad e inclusión definen la moda actual, donde las redes sociales dictan el ritmo del cambio.",
    imagePlaceholder: img5,
    details: [
      "Hoy, la moda cambia a una velocidad nunca antes vista. Las redes sociales impulsan microtendencias globales en cuestión de días.",
      "Existe una creciente conciencia sobre la sostenibilidad, la diversidad corporal y la inclusión.",
      "La moda actual se basa en la expresión personal, la responsabilidad ambiental y la influencia digital. La moda ya no pertenece solo a diseñadores; pertenece a todos."
    ]
  }
];
