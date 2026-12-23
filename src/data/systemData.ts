import {
  Activity,
  Clock,
  Hash,
  Shield,
  Users,
  AlertTriangle,
  Eye,
  Heart,
  Compass,
  User,
  MessageSquare,
  Share2,
  History,
  Leaf,
  Globe,
  BookOpen,
  type LucideIcon,
} from 'lucide-react';

export type EpistemologicalRootId = 'cuerpo' | 'lenguaje' | 'relacion' | 'tiempo';

export interface EpistemologicalRootItem {
  id: EpistemologicalRootId;
  name: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
}

export type RelationalFieldId = 'vida' | 'mundo' | 'significado';

export interface RelationalFieldItem {
  id: RelationalFieldId;
  name: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
}

export interface RootItem {
  id: number;
  name: string;
  function: string;
  consequence: string;
  icon: LucideIcon;
  description: string;
}

export interface LevelItem {
  level: number;
  title: string;
  desc: string;
}

export interface ResearchEntry {
  category: string;
  title: string;
  content: string;
}

export type ResearchDataMap = Record<number, ResearchEntry[]>;

export const epistemologicalRoots: EpistemologicalRootItem[] = [
  {
    id: 'cuerpo',
    name: 'Cuerpo',
    subtitle: 'Condición biológica y material',
    description: 'Condición biológica y material de la existencia humana. Capacidades y limitaciones corporales en la percepción, acción y adaptación.',
    icon: User,
  },
  {
    id: 'lenguaje',
    name: 'Lenguaje',
    subtitle: 'Producción y transmisión simbólica',
    description: 'Sistemas mediante los cuales se producen, organizan, expresan y transmiten significados.',
    icon: MessageSquare,
  },
  {
    id: 'relacion',
    name: 'Relación',
    subtitle: 'Interacción y vida social',
    description: 'Condición relacional de la existencia. Interacciones, cooperación, conflicto, cuidado y organización social.',
    icon: Share2,
  },
  {
    id: 'tiempo',
    name: 'Tiempo',
    subtitle: 'Cambio, memoria y duración',
    description: 'Dimensión temporal de la existencia y del cambio. Ciclos, memoria, duración, generaciones y transformaciones.',
    icon: History,
  },
];

export const relationalFields: RelationalFieldItem[] = [
  {
    id: 'vida',
    name: 'Vida',
    subtitle: 'Organización y adaptación',
    description: 'Procesos de existencia, organización, reproducción, adaptación y transformación de los seres vivos.',
    icon: Leaf,
  },
  {
    id: 'mundo',
    name: 'Mundo',
    subtitle: 'Entorno material y social',
    description: 'Realidad material, física, ambiental y social con la que los organismos interactúan.',
    icon: Globe,
  },
  {
    id: 'significado',
    name: 'Significado',
    subtitle: 'Interpretación y sentido',
    description: 'Procesos de interpretación, representación, valoración y construcción de sentido.',
    icon: BookOpen,
  },
];

export const roots: RootItem[] = [
  {
    id: 1,
    name: 'Dolor',
    function: 'Gestión del daño',
    consequence: 'Cuidado, Medicina, Bioética',
    icon: Activity,
    description: 'Capacidad encarnada de detectar, evitar y reparar el daño a partir de la señal nociceptiva y su elaboración perceptiva. De la vulnerabilidad corporal emerge una de las primeras formas de cohesión humana: sostener y cuidar a quien sufre daño.',
  },
  {
    id: 2,
    name: 'Ritmo',
    function: 'Sincronización y ciclos',
    consequence: 'Música, Calendarios, Astronomía',
    icon: Clock,
    description: 'Percepción de regularidades, intervalos y secuencias en el cuerpo y en el entorno. Permite enlazar los ciclos biológicos con la duración temporal, la memoria entre generaciones, la anticipación estacional y la coordinación colectiva.',
  },
  {
    id: 3,
    name: 'Cantidad',
    function: 'Abstracción numérica',
    consequence: 'Matemáticas, Economía, Computación',
    icon: Hash,
    description: 'Capacidad de distinguir, contar y comparar magnitudes más allá de la percepción inmediata de pocos elementos (subitización). Hace posible registrar proporciones, cuantificar recursos y construir sistemas formales de cálculo.',
  },
  {
    id: 4,
    name: 'Límite',
    function: 'Definición de identidad y frontera',
    consequence: 'Derecho, Ética, Arquitectura',
    icon: Shield,
    description: 'Diferenciación relacional entre yo y otro, interior y exterior, lo permitido y lo vedado. Parte de las fronteras corporales y se proyecta en la demarcación del espacio habitable, la reciprocidad ética y las normas jurídicas.',
  },
  {
    id: 5,
    name: 'Vínculo',
    function: 'Cooperación e interdependencia',
    consequence: 'Familia, Sociedad, Política',
    icon: Users,
    description: 'Capacidad de formar lazos duraderos y sostener la vida en común desde la dependencia temprana hasta redes amplias de reciprocidad. Articula cooperación, cuidado mutuo, gestión del conflicto y organización política.',
  },
  {
    id: 6,
    name: 'Miedo',
    function: 'Previsión de riesgos',
    consequence: 'Estrategia, Defensa, Previsión',
    icon: AlertTriangle,
    description: 'Capacidad de anticipar amenazas y responder ante ellas más allá del peligro inmediato. Transforma la alerta corporal en evaluación de escenarios futuros, preparación colectiva, resguardo material y planificación estratégica.',
  },
  {
    id: 7,
    name: 'Vergüenza',
    function: 'Regulación de la conducta grupal',
    consequence: 'Códigos de honor, Moral, Justicia',
    icon: Eye,
    description: 'Sensibilidad ante la mirada y la evaluación del grupo que modula la propia acción en la vida compartida. Sostiene la pertenencia y el reconocimiento mutuo, dando lugar a códigos de honor, criterios morales e instituciones de justicia.',
  },
  {
    id: 8,
    name: 'Placer',
    function: 'Valoración y recompensa',
    consequence: 'Arte, Juego, Estética, Mercado',
    icon: Heart,
    description: 'Capacidad de valorar experiencias y repetir aquellas que favorecen la vida, el bienestar y la vitalidad compartida. Se despliega desde la recompensa fisiológica hasta la exploración lúdica, la sensibilidad estética y el intercambio de bienes apreciados.',
  },
  {
    id: 9,
    name: 'Sentido',
    function: 'Interpretación y propósito',
    consequence: 'Filosofía, Ciencia, Religión, Historia, Identidad',
    icon: Compass,
    description: 'Capacidad metacognitiva que integra a las demás raíces para interpretar lo que ocurre, elaborar explicaciones y orientar la acción con propósito. Convierte la experiencia vivida en memoria histórica, investigación crítica, relato simbólico e identidad.',
  },
];

export const levels: LevelItem[] = [
  { level: 0, title: 'Marco Teórico', desc: 'Integración y Fundamentos' },
  { level: 1, title: 'Mapa Dimensional', desc: 'Componentes estáticos' },
  { level: 2, title: 'Desarrollo Funcional', desc: 'Dinámica operativa' },
  { level: 3, title: 'Ruptura Cognitiva', desc: 'Procesos, Trauma y Filtro Perceptivo' },
  { level: 4, title: 'Ecosistema', desc: 'Relaciones y Contexto' },
  { level: 5, title: 'Síntesis', desc: 'Integración final y retorno al Todo' },
];

export const researchData: ResearchDataMap = {
  1: [
    {
      category: 'Biológico',
      title: 'Nocicepción y Variabilidad Sensorial',
      content: 'Distinción entre nocicepción (señal nerviosa de daño) y experiencia consciente del dolor. Incluye variaciones neurológicas como la insensibilidad congénita al dolor, que confirma por contraste su papel vital en la preservación corporal.',
    },
    {
      category: 'Funcional',
      title: 'Salto Funcional al Cuidado Prolongado',
      content: 'Salto funcional decisivo: la vulnerabilidad ante el daño deja de implicar abandono y activa prácticas sostenidas de asistencia, protección y reparación colectiva.',
    },
    {
      category: 'Evolutivo',
      title: 'Evidencia Arqueológica del Cuidado',
      content: 'Semilla de conocimiento documentada en restos óseos cicatrizados —como la amputación quirúrgica en Borneo hace ~31,000 años—, evidencia directa de supervivencia asistida que se interpreta en su contexto material sin extrapolar instituciones modernas.',
    },
    {
      category: 'Ecológico',
      title: 'Sistemas Comunitarios de Reparación',
      content: 'El grupo opera como red de resguardo y protomedicina frente a entornos hostiles, transmitiendo saberes empíricos sobre heridas, plantas e inmovilización según cada ecología regional.',
    },
  ],
  2: [
    {
      category: 'Biológico',
      title: 'Cronobiología y Procesamiento Rítmico',
      content: 'Sincronización endógena con ciclos circadianos y ultradianos, junto con variaciones individuales y neurodivergentes en la percepción de intervalos, cadencias y regularidades sensoriales.',
    },
    {
      category: 'Funcional',
      title: 'Salto Funcional de Sincronización Colectiva',
      content: 'La percepción individual del pulso adquiere una función nueva: coordinar movimientos, trabajo, canto y atención conjunta en el tiempo compartido.',
    },
    {
      category: 'Evolutivo',
      title: 'Registros Cíclicos y Cautela Interpretativa',
      content: 'Marcas seriadas del Paleolítico se estudian como posibles semillas de conocimiento sobre fases lunares o estaciones, distinguiendo entre el trazo físico observado y las hipótesis calendáricas aún abiertas.',
    },
    {
      category: 'Ecológico',
      title: 'Pluralidad de Temporalidades Ambientales',
      content: 'Ajuste a monzones, mareas, migraciones y ciclos agrícolas sin una cronología única: cada sociedad articula sus propios calendarios ecológicos y memorias intergeneracionales.',
    },
  ],
  3: [
    {
      category: 'Biológico',
      title: 'Subitización y Diversidad Cognitiva',
      content: 'Reconocimiento inmediato de pequeñas magnitudes aproximadas, compartido con otras especies y modulado por variaciones neurocognitivas y por la existencia documentada de lenguas sin numerales exactos.',
    },
    {
      category: 'Funcional',
      title: 'Salto Funcional al Conteo Simbólico',
      content: 'Paso de estimar magnitudes perceptivas a distinguir, contar y comparar cantidades discretas mediante marcas externas, dedos o palabras numerales.',
    },
    {
      category: 'Evolutivo',
      title: 'Semillas Materiales de Registro',
      content: 'Artefactos con incisiones agrupadas —como el Hueso de Ishango (~20,000 años)— constituyen evidencia material de registro cuantitativo, aunque su uso exacto (conteo, juego o calendario) permanece como hipótesis en discusión.',
    },
    {
      category: 'Ecológico',
      title: 'Contabilidad, Excedente e Intercambio',
      content: 'La medición de cosechas, tiempos, tierras y tributos transforma la gestión de recursos en distintas regiones, sin asumir que toda economía evolucionó de forma lineal hacia el mismo sistema numérico.',
    },
  ],
  4: [
    {
      category: 'Biológico',
      title: 'Frontera Corporal e Inmunológica',
      content: 'La piel, las mucosas y el reconocimiento inmunológico establecen la primera distinción material entre organismo y entorno, con umbrales propioceptivos que varían entre individuos.',
    },
    {
      category: 'Funcional',
      title: 'Salto Funcional Yo/Otro e Interior/Exterior',
      content: 'La delimitación corporal se proyecta hacia el espacio social y simbólico, permitiendo diferenciar identidad propia, pertenencia grupal, resguardo íntimo y alteridad.',
    },
    {
      category: 'Evolutivo',
      title: 'Semillas Espaciales y Ausencia de Evidencia',
      content: 'Fogones, abrigos delimitados y primeros muros atestiguan demarcación espacial; la escasez de restos perecederos en grupos móviles exige no confundir ausencia de evidencia arquitectónica con ausencia de normas territoriales.',
    },
    {
      category: 'Ecológico',
      title: 'Territorios, Umbrales y Normatividad',
      content: 'Articulación situada de fronteras ecológicas, uso común o restringido de recursos y códigos de hospitalidad, cuyas formas jurídicas varían profundamente según cultura y época.',
    },
  ],
  5: [
    {
      category: 'Biológico',
      title: 'Altricialidad y Neurobiología del Apego',
      content: 'La prolongada dependencia posnatal humana exige cuidado aloparental y regulación afectiva, expresados a través de diversos estilos de apego y formas neurodivergentes de reciprocidad.',
    },
    {
      category: 'Funcional',
      title: 'Salto Funcional a la Cooperación Ampliada',
      content: 'Los lazos de cuidado superan el parentesco inmediato para sostener redes extensas de confianza, ayuda mutua, negociación del conflicto y acción coordinada.',
    },
    {
      category: 'Evolutivo',
      title: 'Semillas de Intercambio a Larga Distancia',
      content: 'La circulación prehistórica de obsidiana, conchas y pigmentos a cientos de kilómetros aporta evidencia material de alianzas e interdependencia regional, sin presuponer jerarquías estatales.',
    },
    {
      category: 'Ecológico',
      title: 'Organización Social y Vida Política',
      content: 'Configuración diversa de familias, linajes, comunidades y formas de gobierno para sostener la vida en común, considerando diferencias históricas de género, rango y acceso al poder.',
    },
  ],
  6: [
    {
      category: 'Biológico',
      title: 'Circuitos de Alerta y Variabilidad Reactiva',
      content: 'Respuestas neurofisiológicas rápidas ante el peligro (eje amígdala-autónomo), con variaciones individuales y del sistema nervioso en sensibilidad a la amenaza, habituación y regulación del estrés.',
    },
    {
      category: 'Funcional',
      title: 'Salto Funcional a la Anticipación Temporal',
      content: 'La reacción defensiva inmediata se transforma en previsión consciente de riesgos futuros, simulación de escenarios adversos y preparación coordinada antes de que ocurra el daño.',
    },
    {
      category: 'Evolutivo',
      title: 'Semillas Defensivas y Lectura Contextual',
      content: 'Emplazamientos elevados, fosos, empalizadas y armas se analizan como evidencias de protección o disuasión, evitando atribuir guerra organizada allí donde el registro admite usos cinegéticos o rituales.',
    },
    {
      category: 'Ecológico',
      title: 'Resguardo Colectivo ante la Incertidumbre',
      content: 'Graneros comunales, diversificación de cultivos, refugios y pactos de auxilio operan como mecanismos ecológicos de previsión frente a sequías, depredadores y crisis ambientales.',
    },
  ],
  7: [
    {
      category: 'Biológico',
      title: 'Fisiología de la Evaluación Social',
      content: 'Respuestas corporales involuntarias —rubor, postura, desvío de la mirada— ligadas a la percepción del juicio ajeno, con variaciones neurocognitivas en el procesamiento de señales sociales.',
    },
    {
      category: 'Funcional',
      title: 'Salto Funcional a la Autorregulación Normativa',
      content: 'La sensibilidad inmediata a la desaprobación se interioriza como criterio compartido de conducta, sosteniendo la reputación, la reciprocidad y el cumplimiento de acuerdos sin coerción constante.',
    },
    {
      category: 'Evolutivo',
      title: 'Semillas Históricas de Sanción y Reparación',
      content: 'Textos legales tempranos, tabúes y prácticas restaurativas documentadas muestran cómo distintas sociedades codificaron el honor y la falta, contextualizando siempre quién definía la norma en cada estructura de poder.',
    },
    {
      category: 'Ecológico',
      title: 'Cohesión Comunitaria y Pluralidad Moral',
      content: 'Los códigos de pudor, prestigio y justicia regulan el acceso a bienes comunes y frenan abusos, adoptando formas culturalmente diversas según época, clase y género.',
    },
  ],
  8: [
    {
      category: 'Biológico',
      title: 'Sistemas de Recompensa y Sensibilidad',
      content: 'Vías dopaminérgicas y opioides endógenos que refuerzan experiencias favorables para la vida, con amplia variabilidad sensorial e individual frente al estímulo, el juego y el disfrute.',
    },
    {
      category: 'Funcional',
      title: 'Salto Funcional a la Valoración Estética y Lúdica',
      content: 'El refuerzo fisiológico inmediato se amplía hacia la apreciación simbólica de formas, sabores, sonidos y juegos, cultivando la exploración creativa más allá de la mera urgencia adaptativa.',
    },
    {
      category: 'Evolutivo',
      title: 'Semillas de Expresión Simbólica y Juego',
      content: 'Ocre grabado, cuentas perforadas, flautas de hueso y arte parietal constituyen evidencia directa de prácticas estéticas tempranas, manteniendo abiertas las preguntas sobre sus significados rituales o lúdicos.',
    },
    {
      category: 'Ecológico',
      title: 'Circulación del Valor y Mercados Situados',
      content: 'El aprecio por bienes raros, festivos o bellos impulsa redes de don, prestigio e intercambio mercantil que reconfiguran paisajes productivos y rutas culturales.',
    },
  ],
  9: [
    {
      category: 'Biológico',
      title: 'Inferencia Causal y Metacognición',
      content: 'Integración cortical que relaciona memoria, emoción y detección de patrones para reducir la incertidumbre, incluyendo variaciones cognitivas en la tolerancia a la ambigüedad y la construcción narrativa.',
    },
    {
      category: 'Funcional',
      title: 'Salto Funcional Metacognitivo Integrador',
      content: 'Capacidad que articula a las otras ocho raíces para preguntar por el cómo y el porqué, distinguir entre lo observado y lo imaginado, y orientar la vida mediante propósitos e identidades.',
    },
    {
      category: 'Evolutivo',
      title: 'Semillas Simbólicas y Límites de la Evidencia',
      content: 'Sepulturas con ajuar, cosmogramas y escrituras tempranas evidencian elaboración simbólica e histórica; el rigor metodológico separa el registro material comprobado de las creencias intangibles que permanecen abiertas a investigación.',
    },
    {
      category: 'Ecológico',
      title: 'Cosmovisiones, Ciencia y Puntos Ciegos',
      content: 'Filosofías, ciencias, religiones e historias sitúan a cada sociedad en el cosmos, exigiendo también examinar lo que cada época no pudo explicar o lo que sus instituciones invisibilizaron.',
    },
  ],
};
