# Catrina Runway - Agent Hooks Configuration

Este directorio contiene la configuración de Agent Hooks para el proyecto Catrina Runway, diseñados para automatizar tareas de desarrollo y mejorar la experiencia del juego.

## Archivos de Configuración

### `config.json` - Hooks Principales del Juego
Contiene los hooks principales que implementan la lógica de balance dinámico del juego:
- **Sistema Anti-Frustración**: Detecta y mitiga la frustración del jugador
- **Detector de Dominio**: Aumenta el desafío para jugadores expertos
- **Sistema Pity Gacha**: Implementa garantías estilo Genshin Impact
- **Balanceador de Colección**: Prioriza recompensas faltantes
- **Sistema de Regreso**: Bonificaciones para jugadores que regresan

### `dev-workflow.json` - Hooks de Desarrollo
Automatiza tareas del flujo de desarrollo:
- **Auto-Test en Guardado**: Ejecuta tests automáticamente
- **Reinicio Automático MCP**: Reinicia servidores MCP al cambiar configuración
- **Validador de Reglas Steering**: Valida sintaxis de reglas de balance
- **Revisor de Contenido Cultural**: Verifica autenticidad cultural
- **Corrector Español**: Revisa ortografía del contenido en español

### `mcp-integration.json` - Hooks de Integración MCP
Facilita el trabajo con servidores MCP:
- **Test Generador de Contenido**: Prueba el servidor de contenido MCP
- **Test Motor de Balance**: Prueba el servidor de balance MCP
- **Test Analytics**: Prueba el servidor de analytics MCP
- **Validar Configuración MCP**: Verifica la configuración MCP
- **Generar Contenido Cultural**: Genera contenido del Día de Muertos

### `game-development.json` - Hooks de Desarrollo del Juego
Optimiza el desarrollo específico del juego:
- **Validador de Outfits**: Verifica combinaciones culturalmente apropiadas
- **Ajustador de Dificultad**: Balancea automáticamente la dificultad
- **Rastreador de Progreso**: Monitorea el progreso de la colección
- **Verificador de Diálogos**: Valida diálogos en español
- **Optimizador de Rendimiento**: Mejora automáticamente el FPS

## Cómo Usar los Hooks

### Hooks Automáticos
Los hooks automáticos se ejecutan basados en triggers específicos:
```json
{
  "trigger": "onFileSave",
  "condition": "file.extension === '.ts'",
  "action": "runRelevantTests"
}
```

### Hooks Manuales
Los hooks manuales aparecen como botones en la interfaz de Kiro:
```json
{
  "trigger": "manual",
  "manual": true,
  "buttonText": "🎭 Test Content Generator"
}
```

## Configuración de Triggers

### Triggers Disponibles
- `onFileSave`: Cuando se guarda un archivo
- `onBuild`: Durante el proceso de build
- `onChallengeComplete`: Al completar un desafío del juego
- `onGachaPull`: Al hacer un pull del gacha
- `onOutfitChange`: Al cambiar el outfit
- `onLogin`: Al iniciar sesión
- `manual`: Ejecución manual por botón

### Condiciones
Las condiciones determinan cuándo se ejecuta un hook:
- `always`: Siempre se ejecuta
- `file.extension === '.ts'`: Solo para archivos TypeScript
- `consecutiveLosses >= 3`: Después de 3 derrotas consecutivas
- `pullsSinceLegendary >= 75`: Después de 75 pulls sin legendario

## Prioridades

- `critical`: Máxima prioridad, se ejecuta inmediatamente
- `high`: Alta prioridad, importante para la experiencia
- `medium`: Prioridad media, mejoras y validaciones
- `low`: Baja prioridad, análisis y métricas

## Integración con el Código

Los hooks se integran con el sistema AgentHooksSystem en `src/lib/kiro.ts`:

```typescript
import { initializeKiroHooks } from './lib/kiro'

const hooks = initializeKiroHooks()

// Ejecutar hooks automáticamente
hooks.onChallengeComplete(challengeResult)
hooks.onGachaPull(gachaResults)
hooks.onOutfitChange(currentOutfit)
```

## Personalización

Para añadir nuevos hooks:

1. Edita el archivo de configuración apropiado
2. Define el trigger, condición y acción
3. Establece la prioridad adecuada
4. Habilita el hook con `"enabled": true`

## Monitoreo

Los hooks registran su ejecución y rendimiento:
- Tiempo de ejecución
- Resultados de la acción
- Errores y excepciones
- Historial de las últimas 100 ejecuciones

## Mejores Prácticas

1. **Usa prioridades apropiadas**: Critical solo para funcionalidad esencial
2. **Condiciones específicas**: Evita hooks que se ejecuten demasiado frecuentemente
3. **Timeouts razonables**: Los hooks tienen un timeout de 30 segundos
4. **Validación cultural**: Siempre valida contenido relacionado con Día de Muertos
5. **Rendimiento**: Monitorea el impacto en el rendimiento del juego

## Troubleshooting

### Hook no se ejecuta
- Verifica que `"enabled": true`
- Revisa que la condición se cumpla
- Checa los logs de Kiro para errores

### Hook se ejecuta demasiado
- Ajusta la condición para ser más específica
- Considera cambiar la prioridad
- Añade throttling si es necesario

### Errores de timeout
- Simplifica la acción del hook
- Divide hooks complejos en varios más simples
- Verifica dependencias externas

## Soporte

Para más información sobre Agent Hooks:
- Usa el comando `Open Kiro Hook UI` en la paleta de comandos
- Consulta la documentación de Kiro IDE
- Revisa los ejemplos en este directorio