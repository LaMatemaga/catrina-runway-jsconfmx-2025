# Prompt para Kiro: Catrina Runway - Juego de Vestir con Pasarela

## Contexto del Challenge

Estoy participando en un challenge de AWS Kiro con temática del Día de Muertos. Necesito crear una aplicación que cumpla con estos niveles de complejidad:

- **Nivel Ofrenda (Básico)**: App funcional + diseño responsivo = 1 boleto 🎫
- **Nivel Catrina (Avanzado)**: Features interactivas + persistencia de datos = 2 boletos 🎫🎫
- **Nivel Mictlán (Bonus)**: Usa todo el stack de Kiro (MCP, Steering, Hooks) = 3 boletos 🎫🎫🎫

## Descripción del Juego

Crea **"Catrina Runway"**, un juego de vestir catrinas inspirado en Infinity Nikki con las siguientes características:

### Concepto Core
- Juego de dress-up donde el jugador personaliza una catrina
- Sistema de desafíos temáticos donde debe vestir la catrina según criterios específicos
- Al terminar de vestir, la catrina camina por una **PASARELA** mientras se muestran los puntos obtenidos
- Mecánicas de colección, progresión y gacha

### Flujo Principal del Juego

```
1. Pantalla de Inicio
   ↓
2. Menú Principal (Vestidor, Desafíos, Colección, Gacha)
   ↓
3. Seleccionar Desafío Temático
   ↓
4. Pantalla de Vestidor (personalizar catrina)
   ↓
5. [CRUCIAL] Animación de Pasarela con scoring en tiempo real
   ↓
6. Pantalla de Resultados y Recompensas
   ↓
7. Loop: ganar monedas → gacha → nuevas piezas → nuevos desafíos
```

## Requisitos Técnicos Detallados

### Stack Tecnológico

```javascript
// Frontend
- React 18 + TypeScript
- Tailwind CSS para estilos
- Framer Motion para animaciones
- React Three Fiber / Three.js para el modelo 3D de la catrina
- Zustand para state management

// Persistencia
- LocalStorage para datos básicos (Nivel Ofrenda)
- Supabase para persistencia avanzada (Nivel Catrina+)

// Kiro Integration (NIVEL MICTLÁN - OBLIGATORIO)
- MCP para generación dinámica de contenido
- Steering para balanceo y dificultad adaptativa
- Hooks personalizados para eventos del juego
```

### Sistema de Vestimenta

#### Slots de la Catrina (8 categorías):

```javascript
const slots = {
  rostro: "Maquillaje de calavera (diseños variados)",
  cabello: "Peinados con accesorios",
  vestido: "Atuendo principal (diferentes estilos)",
  calzado: "Zapatos/botines elegantes",
  joyeria: "Collares, aretes, pulseras",
  sombrero: "Sombreros decorados",
  flores: "Coronas de flores (cempasúchil, rosas)",
  mascota: "Xoloitzcuintle, mariposas monarca, colibríes"
};
```

#### Sistema de Rareza:

```javascript
const rarities = {
  1: { nombre: "Común ⚪", dropRate: "50%", color: "#9CA3AF" },
  2: { nombre: "Raro 🟢", dropRate: "30%", color: "#10B981" },
  3: { nombre: "Épico 🔵", dropRate: "15%", color: "#3B82F6" },
  4: { nombre: "Legendario 🟣", dropRate: "4%", color: "#A855F7" },
  5: { nombre: "Mítico 🟠", dropRate: "1%", color: "#F59E0B", special: "Con animaciones" }
};
```

#### Atributos de Cada Pieza:

```javascript
const attributes = {
  elegancia: 0-500,    // Formal, refinado
  tradicion: 0-500,    // Cultural, auténtico  
  modernidad: 0-500,   // Contemporáneo, innovador
  fantasia: 0-500,     // Mágico, irreal
  colorido: 0-500,     // Vibrante, alegre
  oscuridad: 0-500     // Gótico, misterioso
};
```

### Sistema de Desafíos

Cada desafío debe incluir:

```javascript
const desafioEjemplo = {
  id: "desafio-001",
  tema: "Baile de Gala en el Panteón",
  descripcion: "Una noche elegante bajo las estrellas, donde las almas celebran con música y danza",
  criterios: [
    { atributo: "elegancia", peso: 0.40, nombre: "Elegancia" },
    { atributo: "oscuridad", peso: 0.30, nombre: "Atmósfera Nocturna" },
    { atributo: "tradicion", peso: 0.20, nombre: "Respeto Tradicional" },
    { atributo: "fantasia", peso: 0.10, nombre: "Toque Mágico" }
  ],
  tagsPreferidos: ["formal", "negro", "dorado", "elegante", "nocturno"],
  oponenteIA: {
    nombre: "Doña Carlota",
    personalidad: "Aristocrática y exigente",
    outfit: { /* piezas específicas */ }
  },
  recompensas: {
    petalos: 100,
    velas: 5,
    piezaNueva: true
  }
};
```

### 🎭 PASARELA - Feature Crucial

**IMPORTANTE**: Cuando el jugador termine de vestir su catrina y presione "Competir", debe ocurrir lo siguiente:

#### Secuencia de Animación de Pasarela:

```javascript
const secuenciaPasarela = {
  1: {
    accion: "Transición elegante desde pantalla de vestidor",
    duracion: "1 segundo",
    efecto: "Fade out + zoom in"
  },
  
  2: {
    accion: "Escenario de pasarela aparece",
    descripcion: "Runway iluminado con luces, público difuminado a los lados, spotlight en el centro",
    ambiente: "Música de fondo elegante (instrumental mexicano moderno)",
    duracion: "0.5 segundos"
  },
  
  3: {
    accion: "Catrina entra caminando por la pasarela",
    animacion: "Walk cycle elegante, pose cada 2-3 pasos",
    camara: "Sigue a la catrina, rotaciones dinámicas",
    duracion: "6-8 segundos"
  },
  
  4: {
    accion: "SCORING EN TIEMPO REAL durante la caminata",
    descripcion: "Mientras camina, aparecen los puntos de cada criterio",
    visual: [
      "Criterio 1: Elegancia... [animación de cuenta] → 85/100 ⭐",
      "Criterio 2: Atmósfera Nocturna... [animación] → 72/100 ⭐",
      "Criterio 3: Respeto Tradicional... [animación] → 90/100 ⭐",
      "Criterio 4: Toque Mágico... [animación] → 68/100 ⭐"
    ],
    posicion: "Side panel derecho o superior",
    efectos: "Sparkles, confetti si score alto, aplausos del público",
    duracion: "Sincronizado con la caminata (1-2 segundos por criterio)"
  },
  
  5: {
    accion: "Pose final en el centro de la pasarela",
    animacion: "Catrina hace pose dramática/elegante",
    efectos: "Flashazos de cámaras, spotlight intenso",
    scoreTotal: "Aparece score total grande: 'SCORE TOTAL: 81/100'",
    duracion: "2-3 segundos"
  },
  
  6: {
    accion: "Comparación con oponente IA",
    visual: "Split screen: tu catrina vs catrina oponente",
    texto: "Tu puntuación: 81 | Doña Carlota: 76",
    resultado: "¡VICTORIA! ✨" o "Derrota... 💔",
    duracion: "2 segundos"
  },
  
  7: {
    accion: "Transición a pantalla de recompensas",
    efecto: "Fade to pantalla de resultados con premios"
  }
};
```

#### Elementos Visuales de la Pasarela:

```javascript
const elementosPasarela = {
  escenario: {
    runway: "Plataforma larga y elevada, textura elegante",
    iluminacion: "Luces laterales en secuencia, spotlight central",
    fondo: "Público difuminado (siluetas oscuras con aplausos)",
    decoracion: "Flores de cempasúchil a los lados, velas, papel picado suspendido"
  },
  
  camaras: {
    inicio: "Wide shot de toda la pasarela",
    durante: "Tracking shot siguiendo a la catrina, rotaciones suaves",
    final: "Close-up de la pose final desde abajo (ángulo heroico)"
  },
  
  efectosSonoros: {
    pasos: "Sonido de tacones en pasarela",
    ambiente: "Música instrumental elegante + murmullos de público",
    scoring: "Sonido de 'ding' al sumar puntos",
    aplausos: "Aumentan de intensidad según score"
  },
  
  particulas: {
    scoreAlto: "Confetti dorado, sparkles brillantes",
    scoreNormal: "Pequeñas lucecitas",
    scoreBajo: "Pétalos cayendo suavemente"
  }
};
```

### Sistema de Progresión

```javascript
const economia = {
  monedas: {
    petalos: {
      icono: "🌸",
      uso: "Comprar piezas comunes en tienda",
      ganancia: "Completar desafíos (50-200 por desafío)"
    },
    velas: {
      icono: "🕯️",
      uso: "Hacer gacha pulls",
      ganancia: "Desafíos difíciles, daily login, achievements"
    }
  },
  
  gacha: {
    pull1: { costo: "10 velas", garantia: "Mínimo 2⭐" },
    pull10: { costo: "90 velas", garantia: "Mínimo un 3⭐", pity: "4⭐ cada 80 pulls" }
  }
};
```

## Implementación por Niveles

### NIVEL OFRENDA (Básico - 1 Boleto)

**Requisitos mínimos:**

```
✅ Catrina 2D o 3D simple estática
✅ 5 slots básicos (rostro, cabello, vestido, calzado, joyería)
✅ 30 piezas predefinidas (JSON estático)
✅ 3 desafíos temáticos hardcodeados
✅ Sistema de scoring funcional
✅ Pasarela SIMPLIFICADA:
   - Animación básica de caminata (puede ser sprite 2D)
   - Scoring se muestra paso a paso
   - Transiciones simples
✅ UI responsiva (mobile + desktop)
✅ Drag & drop o click para vestir
✅ LocalStorage para guardar outfit favorito
```

### NIVEL CATRINA (Avanzado - 2 Boletos)

**Agrega:**

```
✅ 8 slots completos (incluye sombrero, flores, mascota)
✅ 80-100 piezas organizadas en sets temáticos
✅ 10 desafíos variados
✅ Sistema gacha básico (sin pity)
✅ Modelo 3D con rotación (Three.js)
✅ Sistema de rareza 1-4 estrellas
✅ Pasarela MEJORADA:
   - Modelo 3D camina por runway
   - Múltiples ángulos de cámara
   - Efectos de luces y partículas
   - Animación de pose final
✅ Persistencia en Supabase:
   - Colección de piezas
   - Historial de desafíos
   - Mejores puntuaciones
✅ Sistema de monedas (pétalos + velas)
✅ Animaciones fluidas (Framer Motion)
✅ Daily rewards
✅ Sistema de achievements
```

### NIVEL MICTLÁN (Máximo - 3 Boletos)

**Agrega (OBLIGATORIO USAR KIRO):**

#### 🤖 Integración MCP (Model Context Protocol):

```javascript
// FUNCIONES QUE DEBES IMPLEMENTAR CON KIRO MCP:

// 1. Generación Dinámica de Desafíos
const generarDesafioConKiro = async () => {
  /* 
  Usa Kiro MCP para generar desafíos únicos:
  - Tema creativo y evocador
  - 3-4 criterios de evaluación balanceados
  - Tags preferidos coherentes
  - Descripción narrativa del escenario
  - Oponente IA con nombre y personalidad
  
  Cada desafío debe ser único y no repetirse
  */
};

// 2. Generación de Oponentes IA
const generarOponenteIA = async (desafio) => {
  /*
  Usa Kiro MCP para crear rival coherente:
  - Nombre y personalidad única
  - Outfit que compite con el jugador
  - Diálogo pre-pasarela (texto de trash talk elegante)
  - Diálogo post-pasarela (felicitación o consolación)
  - Stats balanceados según dificultad
  */
};

// 3. Feedback Narrativo Post-Pasarela
const generarFeedbackNarrativo = async (outfit, score, desafio) => {
  /*
  Usa Kiro MCP para generar comentario del jurado:
  - Tono: elegante, constructivo, cultural
  - Menciona 2 aciertos específicos del outfit
  - 1 sugerencia de mejora
  - Relacionado con el tema del desafío
  - Máximo 3-4 oraciones
  - DEBE aparecer después de la animación de pasarela
  */
};

// 4. Generador de Piezas Especiales (Eventos)
const generarPiezaLimitada = async (temaEvento) => {
  /*
  Para eventos especiales, genera piezas únicas:
  - Nombre poético en español
  - Descripción visual detallada
  - Stats balanceados
  - Efecto especial visual (shader o partículas)
  */
};
```

#### 🎯 Integración Steering:

```javascript
// FUNCIONES QUE DEBES IMPLEMENTAR CON KIRO STEERING:

// 1. Ajuste Dinámico de Dificultad
const ajustarDificultadConSteering = async (historialJugador) => {
  /*
  Usa Steering para adaptar el juego:
  
  SI jugador pierde 3 veces seguidas:
  - Reduce stats del oponente IA en 15%
  - Hace criterios más generosos
  - Otorga bonus motivacional de +10% al score
  
  SI jugador gana 5 veces seguidas:
  - Aumenta dificultad gradualmente
  - Oponentes con mejores outfits
  - Criterios más estrictos
  */
};

// 2. Balanceo de Gacha (Anti-Frustración)
const balancearGachaConSteering = async (historialPulls) => {
  /*
  Usa Steering para garantías:
  - Si 30 pulls sin épico → forzar drop épico
  - Si 80 pulls sin legendario → pity garantizado
  - Mensaje motivacional: "El destino te sonríe... ✨"
  */
};

// 3. Generación de Desafíos Balanceados
const balancearDesafioConSteering = async (coleccionJugador) => {
  /*
  Usa Steering para crear desafíos alcanzables:
  - 60% de piezas requeridas que el jugador YA tiene
  - 40% de piezas que necesita obtener (motivación)
  - Evita desafíos imposibles o demasiado fáciles
  */
};
```

#### 🪝 Hooks Personalizados:

```javascript
// HOOKS QUE DEBES IMPLEMENTAR:

// 1. useAutoSave
const useAutoSave = () => {
  /*
  - Auto-guarda cada cambio en outfit → LocalStorage
  - Sincroniza logros con Supabase cada minuto
  - Backup de colección cada hora
  - Previene pérdida de datos
  */
};

// 2. useEventSystem
const useEventSystem = () => {
  /*
  Sistema de eventos y notificaciones:
  - Detecta: nuevo desafío disponible (daily)
  - Detecta: banner limitado por expirar (<24h)
  - Detecta: logro desbloqueado
  - Muestra toast notifications
  */
};

// 3. useGameplayAnalytics
const useGameplayAnalytics = () => {
  /*
  Tracking para mejorar UX:
  - Tiempo promedio por sesión
  - Desafíos más/menos populares
  - Tasa de conversión gacha
  - Items más usados
  - Usa esta data para sugerir mejoras con Kiro
  */
};

// 4. useAchievements
const useAchievements = () => {
  /*
  Sistema de logros:
  - Detecta condiciones cumplidas
  - Desbloquea achievements con animación
  - Otorga recompensas automáticas
  Ejemplos:
  - "Primera Victoria": completar primer desafío → 50 velas
  - "Coleccionista": 50 piezas → 100 velas
  - "Perfecta": score 95+ → pieza legendaria
  */
};

// 5. useCollectionSync
const useCollectionSync = () => {
  /*
  Sincronización cloud:
  - Guarda colección en Supabase
  - Permite restaurar en otro dispositivo
  - Maneja conflictos de datos
  */
};
```

#### Features Adicionales Nivel Mictlán:

```
✅ Sistema gacha completo con pity
✅ 10+ sets temáticos completos con bonus
✅ Rareza 5 estrellas con animaciones (shaders, particles)
✅ Boss battles especiales (La Catrina Original, etc)
✅ Pasarela AVANZADA:
   - Múltiples poses durante caminata
   - Efectos de iluminación dinámica
   - Partículas según score (confetti dorado, pétalos)
   - Flashazos de cámaras en pose final
   - Comparación visual con oponente IA
✅ Modo foto (capturar outfit con filtros)
✅ Exportar/compartir outfits (screenshot + link)
✅ Eventos temporales con banners limitados
✅ Leaderboard de desafíos
✅ Tutorial interactivo con narrativa
✅ PWA con modo offline
```

## Sets Temáticos Sugeridos

Crea al menos 10 sets completos (cada set = 8 piezas, una por slot):

```javascript
const setsEjemplo = [
  {
    nombre: "Tehuana Eterna",
    tema: "Inspirado en trajes tradicionales de Oaxaca",
    rareza: 4,
    bonus: "+50 elegancia, +100 tradición cuando se usa completo",
    piezas: ["rostro_tehuana", "cabello_trenzas", "vestido_huipil", ...]
  },
  {
    nombre: "Monarca Celestial",
    tema: "Mariposas monarca y elementos dorados",
    rareza: 5,
    bonus: "+80 fantasía, +60 colorido, alas animadas",
    piezas: [...]
  },
  {
    nombre: "Reina del Mictlán",
    tema: "Oscura, real, con corona de calaveras",
    rareza: 5,
    bonus: "+100 oscuridad, +70 elegancia, aura misteriosa",
    piezas: [...]
  },
  // ... más sets
];
```

## UI/UX Guidelines

### Pantallas Principales:

1. **Splash Screen**: Logo "Catrina Runway" con animación de pétalos
2. **Menú Principal**: 4 botones grandes (Vestidor, Desafíos, Gacha, Colección)
3. **Pantalla de Desafío**: Card con tema, descripción, criterios, recompensas
4. **Pantalla de Vestidor**: 
   - Modelo 3D central rotable
   - Panel izquierdo: slots actuales
   - Panel derecho: inventario de piezas con filtros
   - Stats en tiempo real
5. **Pasarela (CLAVE)**: Ver especificación detallada arriba
6. **Resultados**: Score, comparación, feedback narrativo, recompensas
7. **Gacha**: Animación de pull, reveal dramático

### Paleta de Colores:

```css
:root {
  --primary: #FF6B9D; /* Rosa mexicano */
  --secondary: #FDB913; /* Amarillo cempasúchil */
  --accent: #9B4DCA; /* Morado */
  --dark: #1F1B24; /* Negro para UI */
  --light: #FFF5E6; /* Beige claro */
  --success: #10B981; /* Verde */
  --legendary: #A855F7; /* Morado legendario */
  --mythic: #F59E0B; /* Dorado mítico */
}
```

### Tipografía:

```css
/* Headers: fuente decorativa mexicana */
@import url('https://fonts.googleapis.com/css2?family=Pirata+One&display=swap');

/* Body: legible y moderna */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
```

## Estructura de Archivos Sugerida

```
/src
  /components
    /Catrina
      - CatrinaModel3D.tsx
      - CatrinaViewer.tsx
    /Dresser
      - DresserScreen.tsx
      - SlotSelector.tsx
      - PieceInventory.tsx
    /Runway (CRUCIAL)
      - RunwayScene.tsx
      - RunwayCamera.tsx
      - ScoringDisplay.tsx
      - RunwayLighting.tsx
    /Challenge
      - ChallengeCard.tsx
      - ChallengeScreen.tsx
    /Gacha
      - GachaScreen.tsx
      - PullAnimation.tsx
    /UI
      - Button.tsx
      - Card.tsx
      - Modal.tsx
      - Toast.tsx
  /hooks
    - useAutoSave.ts
    - useEventSystem.ts
    - useAchievements.ts
    - useGameplayAnalytics.ts
    - useCollectionSync.ts
  /store
    - gameStore.ts (Zustand)
  /data
    - pieces.json
    - sets.json
    - challenges.json (seed inicial)
  /lib
    - kiro.ts (MCP, Steering, Hooks integration)
    - supabase.ts
    - scoring.ts
  /utils
    - animations.ts
    - constants.ts
```

## Datos de Ejemplo

### Pieza Individual:

```json
{
  "id": "vestido_tehuana_001",
  "nombre": "Huipil de Gala Bordado",
  "slot": "vestido",
  "rareza": 4,
  "set": "Tehuana Eterna",
  "descripcion": "Vestido tradicional oaxaqueño con bordados florales a mano",
  "stats": {
    "elegancia": 380,
    "tradicion": 450,
    "modernidad": 120,
    "fantasia": 180,
    "colorido": 400,
    "oscuridad": 50
  },
  "tags": ["formal", "oaxaca", "flores", "tradicional", "bordado"],
  "imagen": "/assets/pieces/vestidos/tehuana_001.png",
  "modelo3D": "/assets/models/vestidos/tehuana_001.glb",
  "efectoEspecial": null
}
```

### Desafío Inicial:

```json
{
  "id": "challenge_001",
  "tema": "Celebración del Amanecer",
  "descripcion": "Las almas dan la bienvenida al nuevo día con un atuendo que refleje esperanza y tradición",
  "dificultad": 3,
  "criterios": [
    {
      "atributo": "tradicion",
      "peso": 0.35,
      "nombre": "Respeto a las Raíces"
    },
    {
      "atributo": "colorido",
      "peso": 0.30,
      "nombre": "Vitalidad"
    },
    {
      "atributo": "elegancia",
      "peso": 0.25,
      "nombre": "Gracia"
    },
    {
      "atributo": "fantasia",
      "peso": 0.10,
      "nombre": "Toque Mágico"
    }
  ],
  "tagsPreferidos": ["tradicional", "colorido", "flores", "alegre", "mañana"],
  "oponenteIA": {
    "nombre": "Doña Lupita",
    "personalidad": "Abuela cariñosa y sabia",
    "dialogoPre": "Ah, mija, ¡qué bonito te has de ver! A ver si me ganas esta vez...",
    "dialogoPost": {
      "victoria": "¡Ay, qué orgullosa estoy! Lo hiciste precioso, mi niña.",
      "derrota": "No te preocupes, corazón. La práctica hace al maestro."
    },
    "outfitBase": ["rostro_lupita", "cabello_chongo", "vestido_floral_001", "zapatos_comodos", "collar_perlas", "rebozo_azul", "flores_sencillas", null]
  },
  "recompensas": {
    "petalos": 150,
    "velas": 8,
    "piezaNueva": true,
    "experiencia": 100
  }
}
```

## Testing y Validación

### Checklist de Funcionalidades:

```
NIVEL OFRENDA:
□ Catrina se visualiza correctamente
□ Drag & drop funciona en todos los slots
□ Scoring calcula correctamente
□ Pasarela se anima (versión simple)
□ Responsive en mobile y desktop
□ LocalStorage guarda outfit

NIVEL CATRINA:
□ 8 slots funcionando
□ Gacha sistema funcional
□ Supabase guarda y recupera datos
□ Rotación 3D del modelo
□ Sistema de rareza visible
□ Daily rewards se otorgan
□ Pasarela mejorada con múltiples ángulos

NIVEL MICTLÁN:
□ Kiro MCP genera desafíos únicos
□ Kiro MCP genera oponentes coherentes
□ Kiro MCP crea feedback narrativo personalizado
□ Steering ajusta dificultad dinámicamente
□ Steering balancea gacha (pity funciona)
□ Hooks de auto-save funcionan
□ Hooks de eventos detectan logros
□ Pasarela avanzada con todos los efectos
□ Partículas según score (confetti, sparkles)
□ Comparación visual con IA
□ Todo el flujo se siente pulido
```

## Entregables Esperados

1. **Código fuente completo** en GitHub/zip
2. **Demo funcional** deployed (Vercel/Netlify)
3. **Video demo** (1-2 minutos mostrando gameplay completo, ESPECIALMENTE LA PASARELA)
4. **Documentación**:
   - README con instrucciones
   - Explicación de uso de Kiro (MCP, Steering, Hooks)
   - Decisiones de diseño
5. **Assets**:
   - Modelos 3D o sprites 2D
   - Piezas de vestir visuales
   - Sonidos (opcional pero recomendado)

## Tips de Implementación

1. **Empieza por el Nivel Ofrenda** y asegúrate de que funciona antes de agregar complejidad
2. **La pasarela es el momento WOW**: invierte tiempo en hacer que se vea espectacular
3. **Usa placeholders al inicio**: sprites 2D simples, luego mejora a 3D
4. **Kiro debe sentirse natural**: no forzado, sino integrado orgánicamente
5. **Performance**: optimiza el 3D para que corra smooth en mobile
6. **Audio**: música elegante + efectos de sonido aumentan el impacto dramáticamente

## Recursos Útiles

- Three.js docs: https://threejs.org/docs/
- React Three Fiber: https://docs.pmnd.rs/react-three-fiber/
- Framer Motion: https://www.framer.com/motion/
- Supabase: https://supabase.com/docs
- Kiro docs: (usar documentación proporcionada en el challenge)

## Tono y Estilo

- **Cultural**: Respetuoso con la tradición del Día de Muertos
- **Elegante**: No infantil, sino sofisticado
- **Celebratorio**: Honra la vida, no se enfoca en tristeza
- **Inclusivo**: Español natural de México
- **Divertido**: Gamificación sin ser frívolo

---

## Prompt Final para Kiro

Kiro, por favor genera el código completo para **"Catrina Runway"** siguiendo TODAS las especificaciones anteriores. Prioriza:

1. ✅ **Funcionalidad completa del Nivel Mictlán** (usa MCP, Steering, Hooks)
2. ✅ **Implementación impecable de la PASARELA** con animación, scoring en tiempo real, y efectos visuales
3. ✅ **Código limpio y bien documentado** con TypeScript
4. ✅ **UI responsiva y hermosa** con Tailwind
5. ✅ **Persistencia de datos** con Supabase
6. ✅ **Performance optimizada** para web y mobile

**Genera el proyecto completo listo para deploy y competir en el challenge. ¡Hazlo impresionante! 💀✨🎭**
