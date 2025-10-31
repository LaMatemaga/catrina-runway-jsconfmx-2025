# 🌺 Catrina Runway - Code of the Dead Challenge 💀

<div align="center">

![Catrina Runway](https://img.shields.io/badge/Catrina-Runway-ff6b9d?style=for-the-badge&logo=sparkles)
![JSConf MX 2025](https://img.shields.io/badge/JSConf-MX%202025-00d4aa?style=for-the-badge&logo=javascript)
![Kiro Powered](https://img.shields.io/badge/Powered%20by-Kiro-8b5cf6?style=for-the-badge&logo=ai)

**Un homenaje al Día de Muertos inspirado en Infinity Nikki**

*Donde la moda se encuentra con la tradición mexicana* ✨

[🎮 Jugar Ahora](#instalación) • [📖 Mecánicas](#mecánicas-del-juego) • [🏆 Challenge](#code-of-the-dead-challenge) • [🛠️ Desarrollo](#desarrollo-con-kiro)

</div>

---

## 🌟 ¿Qué es Catrina Runway?

**Catrina Runway** es un juego de moda y styling inspirado en **Infinity Nikki**, el popular dress-up game, pero con una temática completamente mexicana centrada en el **Día de Muertos**. 

### 🎭 Inspiración: Infinity Nikki
Infinity Nikki es un juego de mundo abierto donde los jugadores:
- Coleccionan y combinan piezas de ropa
- Participan en desafíos de styling
- Compiten contra oponentes IA
- Exploran un mundo mágico lleno de moda

### 💀 Nuestra Visión: Día de Muertos
Catrina Runway toma esa fórmula exitosa y la reimagina con:
- **Estética mexicana**: Catrinas, cempasúchil, papel picado, colores vibrantes
- **Cultura auténtica**: Tradiciones, música, gastronomía y arte mexicano
- **Oponentes únicos**: Personajes inspirados en la rica cultura de México
- **Desafíos temáticos**: Desde ofrendas sagradas hasta quinceañeras reales

---

## 🚀 Instalación

### Prerrequisitos
- **Node.js** 18+ 
- **npm** o **yarn**
- **Kiro IDE** (recomendado para desarrollo)

### Instalación Rápida

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/catrina-runway.git
cd catrina-runway

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm run dev

# O bien, correrlo como productivo
npm run preview

# Abrir en el navegador
# http://localhost:5173
```

### Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run preview      # Preview del build
npm run test         # Ejecutar tests (si están configurados)
```

---

## 🎮 Mecánicas del Juego

### 🌸 Sistema de Colección
- **150+ piezas únicas** inspiradas en la cultura mexicana
- **8 slots de equipamiento**: Rostro, Cabello, Vestido, Calzado, Joyería, Sombrero, Flores, Mascota
- **5 niveles de rareza**: Común → Raro → Épico → Legendario → Mítico
- **Sets temáticos**: Combina piezas del mismo set para bonificaciones especiales

### 🎰 Sistema Gacha (Estilo Genshin Impact)
- **Rates realistas**: 0.5% Mítico, 0.6% Legendario, 5.1% Épico
- **Sistema Pity**: Garantías en 90 pulls (Legendario) y 10 pulls (Épico)
- **Pity Suave**: Probabilidades aumentan después del pull 75
- **Moneda del juego**: Velas (premium) y Pétalos (gratis)

### 🏆 Desafíos de Styling
- **17+ desafíos únicos** con temáticas mexicanas auténticas
- **Oponentes IA únicos**: Cada uno con personalidad, diálogos y stats propias
- **Sistema de scoring avanzado**: 100 puntos posible pero extremadamente difícil
- **Dificultad escalada**: De Principiante (Dif. 2) a Maestro (Dif. 7)

### 🎯 Sistema de Balance Dinámico
- **Anti-Frustración**: Detecta 3 derrotas consecutivas y reduce dificultad
- **Detector de Dominio**: Aumenta desafío para jugadores expertos
- **Whale Detection**: Beneficios especiales para grandes gastadores
- **Sistema de Comeback**: Bonificaciones por ausencia

### 🏅 Logros y Progresión
- **Sistema de achievements** con recompensas
- **Progresión de nivel** basada en experiencia
- **Colección completa**: Incentivos para coleccionistas
- **Métricas de engagement**: Tracking detallado del comportamiento

---

## � Code ofr the Dead Challenge

### 🎃 Contexto del Desafío
Catrina Runway fue desarrollado específicamente para el **Code of the Dead Challenge** de **JSConf MX 2025** en Guadalajara, demostrando las capacidades completas del stack de **Kiro**.

### 🎯 Cumplimiento de los 3 Niveles

#### 🕯️ **Nivel Ofrenda (Básico)** - 1 boleto 🎫
✅ **App funcional completa**
- Juego completamente jugable de principio a fin
- Navegación fluida entre todas las pantallas
- Sistema de colección, gacha y desafíos funcionando

✅ **Diseño responsivo**
- Interfaz adaptativa para desktop, tablet y móvil
- Componentes optimizados con Tailwind CSS
- Experiencia consistente en todos los dispositivos

#### 💀 **Nivel Catrina (Avanzado)** - 2 boletos 🎫🎫
✅ **Features interactivas avanzadas**
- Sistema de gacha con animaciones y efectos
- Desafíos de styling con IA competitiva
- Interfaz 3D interactiva con Three.js
- Sistema de scoring dinámico y complejo

✅ **Persistencia de datos robusta**
- Zustand con persistencia automática
- LocalStorage para métricas y configuraciones
- Estado del juego completamente persistente
- Sistema de backup y recuperación

#### 🌟 **Nivel Mictlán (Bonus)** - 3 boletos 🎫🎫🎫
✅ **Stack completo de Kiro implementado**

**🔧 MCP (Model Context Protocol)**
- Configuración MCP en `.kiro/settings/mcp.json`
- Integración con herramientas externas
- Protocolo de comunicación avanzado

**🎯 Steering Rules**
- Reglas de balance dinámico en `.kiro/steering/game-balance.md`
- Sistema anti-frustración automático
- Balanceo por colección y engagement
- Monetización ética y transparente

**⚡ Agent Hooks**
- 11 hooks configurados en `.kiro/hooks/config.json`
- Detección automática de patrones de juego
- Triggers para frustración, dominio y whale behavior
- Sistema de comeback y engagement

---

## 🛠️ Desarrollo con Kiro

### 🏗️ Arquitectura del Proyecto

```
src/
├── components/           # Componentes React organizados por feature
│   ├── Challenge/       # Sistema de desafíos
│   ├── Collection/      # Galería de piezas
│   ├── Debug/          # Herramientas de desarrollo
│   ├── Dresser/        # Editor de outfits
│   ├── Gacha/          # Sistema de pulls
│   └── Runway/         # Pasarela 3D
├── data/               # Datos del juego (JSON)
├── hooks/              # Custom React hooks
├── lib/                # Utilidades y configuraciones
├── store/              # Estado global (Zustand)
├── utils/              # Funciones auxiliares
└── .kiro/              # Configuración de Kiro
    ├── hooks/          # Agent Hooks
    ├── settings/       # MCP y configuraciones
    └── steering/       # Reglas de balance
```

### 🎨 Stack Tecnológico

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Framer Motion
- **3D**: Three.js + React Three Fiber
- **Estado**: Zustand + Persist
- **Routing**: React Router
- **Icons**: Lucide React
- **AI/Kiro**: MCP + Steering + Agent Hooks

### 🔍 Herramientas de Debug

#### 🎯 Balance Debug Panel
- Monitor en tiempo real del sistema de balance dinámico
- Controles manuales para testing
- Métricas de engagement y frustración
- Acceso: Test Menu → "Mostrar Panel Balance Dinámico"

#### 📊 Scoring Test Panel  
- Testing del sistema de scoring por dificultad
- Análisis de scores máximos posibles
- Verificación de curvas de dificultad
- Acceso: Test Menu → "Mostrar Panel Scoring Test"

---

## 🎨 Características Destacadas

### 🌺 Temática Auténtica
- **Diseño visual**: Inspirado en arte mexicano tradicional
- **Paleta de colores**: Cempasúchil, papel picado, textiles oaxaqueños
- **Música**: Ambiente festivo del Día de Muertos
- **Narrativa**: Historias y personajes con raíces culturales profundas

### 🤖 IA Avanzada
- **Oponentes únicos**: 17+ personajes con personalidades distintas
- **Diálogos contextuales**: Respuestas basadas en victoria/derrota
- **Scoring inteligente**: Sistema que hace 100 puntos casi imposible
- **Balance dinámico**: Adaptación automática al comportamiento del jugador

### 🎮 Experiencia de Juego
- **Progresión satisfactoria**: Curva de aprendizaje bien balanceada
- **Rejugabilidad**: Múltiples estrategias y combinaciones
- **Coleccionismo**: Incentivos para completar sets y raridades
- **Competitividad**: Desafíos que escalan apropiadamente

---

## 📈 Métricas y Analytics

### 🎯 KPIs Implementados
- **Retention**: D1/D7/D30 tracking
- **Session Length**: Promedio 15-25 minutos objetivo
- **Completion Rate**: >70% de desafíos completados
- **Engagement**: Métricas detalladas de comportamiento

### 🔍 Sistemas de Monitoreo
- **Frustration Detection**: Alertas automáticas
- **Whale Behavior**: Identificación de grandes gastadores
- **Churn Risk**: Predicción de abandono
- **A/B Testing**: Framework para experimentos

---

## 🚀 Roadmap Futuro

### 🎯 Próximas Features
- [ ] **Multijugador**: Desafíos cooperativos y competitivos
- [ ] **Eventos Temporales**: Contenido estacional
- [ ] **Personalización Avanzada**: Editor de piezas personalizado
- [ ] **Social Features**: Compartir outfits y competir con amigos

### 🛠️ Mejoras Técnicas
- [ ] **PWA**: Aplicación web progresiva
- [ ] **Optimización**: Lazy loading y code splitting
- [ ] **Accesibilidad**: WCAG 2.1 compliance
- [ ] **Internacionalización**: Soporte multi-idioma

---

## 🤝 Contribuir

### 🐛 Reportar Bugs
1. Usa el Test Menu para debugging
2. Incluye logs de consola
3. Describe pasos para reproducir
4. Especifica navegador y dispositivo

### 💡 Sugerir Features
1. Abre un issue con la etiqueta `enhancement`
2. Describe el caso de uso
3. Incluye mockups si es posible
4. Considera el impacto en el balance del juego

---

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver `LICENSE` para más detalles.

---

## 🙏 Agradecimientos

- **JSConf MX 2025** por el increíble desafío
- **Kiro Team** por las herramientas de desarrollo
- **Infinity Nikki** por la inspiración del gameplay
- **Cultura Mexicana** por la rica tradición que celebramos
- **Mi esposo** por animarme a intentar e iterar esto a pesar de que me tomó 250 créditos de Kiro terminarlo

---

<div align="center">

**¡Que viva México y que viva el código!** 🇲🇽💻

*Desarrollado con ❤️ para JSConf MX 2025 en Guadalajara*

[![Kiro](https://img.shields.io/badge/Built%20with-Kiro-8b5cf6?style=for-the-badge)](https://kiro.ai)
[![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript)](https://typescriptlang.org)

</div>