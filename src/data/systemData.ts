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
  type LucideIcon,
} from 'lucide-react';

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

export const roots: RootItem[] = [
  { id: 1, name: 'Dolor', function: 'Gestión de la Integridad', consequence: 'Medicina, Bioética, Cuidado Social', icon: Activity, description: 'La señal biológica (nocicepción) que se transforma en la capacidad de evitar el daño y proteger la integridad. Es el motor de la primera estructura social humana: el cuidado del vulnerable.' },
  { id: 2, name: 'Ritmo', function: 'Sincronización y Ciclos', consequence: 'Música, Calendarios, Astronomía', icon: Clock, description: 'La gestión del tiempo y el patrón. Desde los latidos biológicos y la detección de ciclos naturales hasta la predicción y coordinación grupal.' },
  { id: 3, name: 'Cantidad', function: 'Abstracción Numérica', consequence: 'Matemáticas, Economía, Computación', icon: Hash, description: 'De la subitización (reconocer pocos objetos) a la abstracción numérica, permitiendo comparar magnitudes, acumular y organizar la realidad.' },
  { id: 4, name: 'Límite', function: 'Identidad y Frontera', consequence: 'Derecho, Ética, Arquitectura', icon: Shield, description: 'La diferenciación entre el dentro y el fuera, lo propio y lo ajeno. Desde la piel biológica hasta el establecimiento de normas, códigos y espacios arquitectónicos.' },
  { id: 5, name: 'Vínculo', function: 'Interdependencia', consequence: 'Sociedad, Familia, Lenguaje', icon: Users, description: 'El paso de la supervivencia individual a la interdependencia. El dolor de uno activa la respuesta de otros, creando redes de confianza y comunicación.' },
  { id: 6, name: 'Miedo', function: 'Previsión de Riesgos', consequence: 'Estrategia, Defensa, Seguros', icon: AlertTriangle, description: 'La alarma neurológica que evoluciona hacia la capacidad de anticipar amenazas en el futuro, dando origen a la estrategia y la necesidad de seguridad.' },
  { id: 7, name: 'Vergüenza', function: 'Moral Grupal', consequence: 'Justicia, Honor, Ética', icon: Eye, description: 'La regulación de la conducta a través de la mirada ajena. Mantiene la cohesión social mediante códigos de honor y la creación de un sistema moral.' },
  { id: 8, name: 'Placer', function: 'Recompensa y Valor', consequence: 'Arte, Juego, Mercado', icon: Heart, description: 'El sistema de recompensa que identifica y fomenta la repetición de lo beneficioso. Evoluciona hacia la valoración estética, el arte y el intercambio.' },
  { id: 9, name: 'Sentido', function: 'Propósito y Totalidad', consequence: 'Filosofía, Ciencia, Religión', icon: Compass, description: 'La raíz maestra. El cerebro busca patrones y causalidad para evitar el estrés del sinsentido. Transmuta la biología en biografía y el instinto en historia.' },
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
    { category: 'Biológico', title: 'Nocicepción', content: 'Diferenciación entre nocicepción (alerta) y dolor (percepción). Mecanismos neurológicos.' },
    { category: 'Funcional', title: 'Capacidad de Cuidado Prolongado', content: 'El dolor deja de ser un motivo de abandono y se convierte en un motivo de cohesión grupal.' },
    { category: 'Evolutivo', title: 'Emergencia del Cuidado', content: 'Evidencia arqueológica como la amputación en Borneo (31,000 años) muestra supervivencia interdependiente.' },
    { category: 'Ecológico', title: 'Protomedicina', content: 'El grupo como "hospital" móvil y sistema de soporte en entornos hostiles.' },
  ],
  2: [
    { category: 'Biológico', title: 'Ritmos Circadianos', content: 'Sincronización biológica con los ciclos día/noche. Cronobiología básica.' },
    { category: 'Funcional', title: 'Sincronización Externa', content: 'Capacidad de predecir ciclos y coordinar acciones grupales en el tiempo.' },
    { category: 'Evolutivo', title: 'Gestión del Tiempo', content: 'Observación de fases lunares y estaciones, evidenciado en herramientas y calendarios primitivos.' },
    { category: 'Ecológico', title: 'Adaptación Estacional', content: 'Migración y agricultura rudimentaria basada en patrones climáticos predecibles.' },
  ],
  3: [
    { category: 'Biológico', title: 'Subitización', content: 'Capacidad cerebral innata para reconocer instantáneamente pequeñas cantidades sin contar.' },
    { category: 'Funcional', title: 'Abstracción Numérica', content: 'Capacidad para comparar, acumular magnitudes y registrar información cuantitativa.' },
    { category: 'Evolutivo', title: 'Huesos de Conteo', content: 'Evidencia prehistórica (como el Hueso de Ishango) del registro de cantidades.' },
    { category: 'Ecológico', title: 'Gestión de Recursos', content: 'Almacenamiento, distribución y eventual intercambio/comercio de bienes.' },
  ],
  4: [
    { category: 'Biológico', title: 'Integridad Física', content: 'La piel como frontera biológica primaria que define el organismo.' },
    { category: 'Funcional', title: 'Definición de Identidad', content: 'Establecimiento de fronteras físicas, morales y territoriales (dentro/fuera).' },
    { category: 'Evolutivo', title: 'Territorialidad', content: 'Delimitación del espacio vital y de asentamientos humanos permanentes.' },
    { category: 'Ecológico', title: 'Límites Ambientales', content: 'Relación con el entorno, demarcación de propiedad y primeros sistemas normativos.' },
  ],
  5: [
    { category: 'Biológico', title: 'Apego y Supervivencia', content: 'Vínculo mamífero necesario para el desarrollo de crías altriciales (dependientes).' },
    { category: 'Funcional', title: 'Cooperación Compleja', content: 'Crear redes de confianza e interdependencia más allá del parentesco directo.' },
    { category: 'Evolutivo', title: 'Evolución del Lenguaje', content: 'Necesidad de comunicación sofisticada para mantener cohesión grupal y transmitir conocimiento.' },
    { category: 'Ecológico', title: 'Organización Social', content: 'Formación de familias, clanes, tribus y eventuales sociedades complejas.' },
  ],
  6: [
    { category: 'Biológico', title: 'Respuesta Lucha/Huida', content: 'Alarma neurológica mediada por la amígdala para responder a amenazas inmediatas.' },
    { category: 'Funcional', title: 'Previsión de Riesgos', content: 'Capacidad de anticipar amenazas en el futuro, no solo reaccionar al presente.' },
    { category: 'Evolutivo', title: 'Estrategia y Defensa', content: 'Creación de herramientas defensivas, fortificaciones protectoras y alianzas.' },
    { category: 'Ecológico', title: 'Mitigación Ambiental', content: 'Desarrollo de seguros (almacenamiento) contra catástrofes naturales y escasez.' },
  ],
  7: [
    { category: 'Biológico', title: 'Regulación Social', content: 'Reacciones fisiológicas (rubor, evitación de mirada) ante la desaprobación del grupo.' },
    { category: 'Funcional', title: 'Conducta Grupal', content: 'Internalización de normas y mantenimiento de la cohesión mediante códigos compartidos.' },
    { category: 'Evolutivo', title: 'Nacimiento de la Moral', content: 'Sistemas primitivos de justicia y ética para regular el comportamiento colectivo.' },
    { category: 'Ecológico', title: 'Equilibrio Comunitario', content: 'Sanción de conductas egoístas que amenazan la supervivencia del grupo en su entorno.' },
  ],
  8: [
    { category: 'Biológico', title: 'Sistema de Recompensa', content: 'Vías dopaminérgicas que fomentan la repetición de conductas beneficiosas.' },
    { category: 'Funcional', title: 'Valoración Estética', content: 'Identificar, crear y repetir experiencias que aportan bienestar y asombro.' },
    { category: 'Evolutivo', title: 'Arte y Juego', content: 'Desarrollo de pintura rupestre, adornos, música, danzas y actividades lúdicas.' },
    { category: 'Ecológico', title: 'Intercambio de Valor', content: 'Búsqueda de bienes valiosos o estéticos que fundamentan el comercio primigenio.' },
  ],
  9: [
    { category: 'Biológico', title: 'Búsqueda de Patrones', content: 'La corteza prefrontal necesita causalidad; el caos genera estrés cognitivo (cortisol).' },
    { category: 'Funcional', title: 'Interpretación y Propósito', content: 'Transmutar la percepción en narrativa; asignar "porqués" a la experiencia.' },
    { category: 'Evolutivo', title: 'Pensamiento Simbólico', content: 'Entierros rituales, proyección temporal y creación de realidades imaginadas (mitos).' },
    { category: 'Ecológico', title: 'Cosmovisión', content: 'Desarrollo de filosofía, ciencia y religión para explicar el lugar humano en el cosmos.' },
  ],
};
