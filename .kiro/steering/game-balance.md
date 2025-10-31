---
inclusion: always
---

# Catrina Runway - Reglas de Balance Dinámico

## Ajuste de Dificultad Adaptativo

### Detección de Frustración del Jugador
- **Trigger**: 3 derrotas consecutivas en desafíos
- **Acción**: Reducir dificultad de oponentes en 15%
- **Duración**: Hasta obtener 2 victorias consecutivas
- **Feedback**: "Los ancestros te bendicen con sabiduría adicional..."

### Detección de Dominio del Jugador  
- **Trigger**: 5 victorias consecutivas con puntuación >85
- **Acción**: Aumentar dificultad de oponentes en 15%
- **Duración**: Hasta obtener 1 derrota
- **Feedback**: "Los maestros de la pasarela te desafían con mayor intensidad..."

### Balanceo por Colección
- **Si colección < 20 piezas**: Reducir requisitos de desafíos en 10%
- **Si colección > 100 piezas**: Aumentar complejidad de criterios en 20%
- **Si faltan piezas de slot específico**: Priorizar recompensas de ese slot

## Sistema Gacha Anti-Frustración

### Pity System Dinámico (Estilo Genshin Impact)
- **Pity Suave Legendario**: Después de 75 pulls sin legendario, aumentar rate +6% por pull
- **Pity Duro Legendario**: Después de 90 pulls sin legendario, garantizar legendario
- **Pity Épico**: Después de 10 pulls sin épico/legendario, garantizar épico mínimo
- **Featured Pity**: 50/50 chance en primer legendario, 100% garantizado en segundo

### Balanceo de Rareza por Progreso (Más Restrictivo)
- **Jugadores nuevos (< 5 piezas)**: Rate épico +2% primeros 10 pulls únicamente
- **Jugadores avanzados (> 100 piezas)**: Rate mítico +0.1% después de 200 pulls totales
- **Jugadores completistas (> 90% colección)**: Priorizar piezas faltantes (sin bonus rates)

### Detección de Whale Behavior
- **Si gasto > 500 velas en 24h**: Activar "Bendición de Mictlán" (+10% rates por 48h)
- **Si gasto > 1000 velas total**: Desbloquear "Altar Sagrado" (garantías mejoradas)

## Generación de Contenido Dinámico

### Desafíos Personalizados
- **Analizar colección del jugador**: Crear desafíos que usen 60% piezas owned, 40% nuevas
- **Detectar slots favoritos**: Generar desafíos que favorezcan esos slots
- **Historial de victorias**: Adaptar temáticas a preferencias mostradas

### Oponentes Adaptativos  
- **Si jugador prefiere elegancia**: Generar oponentes con stats altos en elegancia
- **Si jugador prefiere tradición**: Crear oponentes con diálogos más tradicionales
- **Si jugador experimental**: Oponentes con combinaciones inusuales

### Recompensas Inteligentes
- **Detectar slots vacíos**: Priorizar piezas de slots faltantes en recompensas
- **Analizar estilo preferido**: Ofrecer piezas que complementen el estilo del jugador
- **Progreso de achievements**: Ajustar recompensas para facilitar logros cercanos

## Retención y Engagement

### Sistema de Comeback
- **Si ausencia > 3 días**: Ofrecer "Bienvenida de Catrina" (bonus rewards)
- **Si ausencia > 7 días**: Activar "Llamado de los Ancestros" (double XP por 24h)
- **Si ausencia > 30 días**: "Regreso Triunfal" (guaranteed legendary pull)

### Eventos Dinámicos
- **Si engagement bajo**: Generar evento especial con rewards aumentados
- **Si alta actividad**: Crear desafío comunitario con leaderboards
- **Si completó todo**: Generar contenido "Maestro de la Pasarela" (extreme difficulty)

### Monetización Ética
- **Nunca bloquear progreso**: Siempre mantener path F2P viable
- **Valor percibido**: Asegurar que compras ofrezcan valor real, no ventaja injusta
- **Transparencia**: Mostrar rates reales y explicar sistemas de balance

## Métricas de Éxito

### KPIs Principales
- **Retention D1/D7/D30**: Mantener >80%/60%/40%
- **Session Length**: Promedio 15-25 minutos
- **Completion Rate**: >70% de desafíos completados
- **Satisfaction Score**: >4.5/5 en feedback post-desafío

### Señales de Alerta
- **Frustration Spike**: >5 derrotas consecutivas sin mejora
- **Engagement Drop**: <3 sesiones por semana
- **Churn Risk**: No login por >48h después de derrota
- **Monetization Pressure**: Gasto >200% del promedio sin progreso

## Implementación Técnica

### Triggers de Steering
```javascript
// Ejemplo de implementación
onChallengeComplete(result) {
  if (consecutiveLosses >= 3) {
    activateFrustrationMitigation()
  }
  
  if (consecutiveWins >= 5 && avgScore > 85) {
    increaseDifficultyGradually()
  }
}

onGachaPull(results, history) {
  if (pullsSinceEpic >= 20) {
    applyPitySoftening()
  }
  
  if (totalSpent > whaleThreshold) {
    activateVIPBenefits()
  }
}
```

### Datos Requeridos
- Historial de desafíos (últimos 10)
- Estadísticas de gacha (pulls, rarities obtenidas)
- Tiempo de sesión y frecuencia
- Colección actual y progreso
- Preferencias de estilo detectadas
- Métricas de engagement