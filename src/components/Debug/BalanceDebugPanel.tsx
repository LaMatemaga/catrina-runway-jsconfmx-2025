import React from 'react'
import { useGameStore } from '../../store/gameStore'

export const BalanceDebugPanel: React.FC = () => {
  const {
    consecutiveLosses,
    consecutiveWins,
    recentScores,
    difficultyModifier,
    dailySpent,
    totalSpent,
    engagementMetrics,
    pullsSinceLegendary,
    pullsSinceEpicOrBetter,
    checkFrustrationLevel,
    checkMasteryLevel,
    adjustDifficulty,
    trackSpending,
    resetDailySpending
  } = useGameStore()

  const avgScore = recentScores.length > 0 
    ? recentScores.reduce((a, b) => a + b, 0) / recentScores.length 
    : 0

  return (
    <div className="fixed top-4 right-4 bg-black/80 text-white p-4 rounded-lg text-xs max-w-sm z-50">
      <h3 className="text-yellow-400 font-bold mb-2">🎯 Balance Dinámico Debug</h3>
      
      {/* Estado de Frustración/Dominio */}
      <div className="mb-3">
        <h4 className="text-pink-400 font-semibold">Estado del Jugador</h4>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>Derrotas: <span className="text-red-400">{consecutiveLosses}</span></div>
          <div>Victorias: <span className="text-green-400">{consecutiveWins}</span></div>
          <div>Score Promedio: <span className="text-blue-400">{avgScore.toFixed(1)}</span></div>
          <div>Dificultad: <span className="text-purple-400">{difficultyModifier.toFixed(2)}x</span></div>
        </div>
      </div>

      {/* Gacha Pity */}
      <div className="mb-3">
        <h4 className="text-pink-400 font-semibold">Sistema Gacha</h4>
        <div className="text-xs">
          <div>Pulls sin Legendario: <span className="text-yellow-400">{pullsSinceLegendary}/90</span></div>
          <div>Pulls sin Épico+: <span className="text-purple-400">{pullsSinceEpicOrBetter}/10</span></div>
          {pullsSinceLegendary >= 75 && (
            <div className="text-yellow-300">⚡ Pity Suave: +{((pullsSinceLegendary - 74) * 0.6).toFixed(1)}%</div>
          )}
          {pullsSinceLegendary >= 90 && (
            <div className="text-yellow-200">💎 Pity Duro: Garantizado!</div>
          )}
          {pullsSinceEpicOrBetter >= 10 && (
            <div className="text-purple-300">🟣 Pity Épico: Garantizado!</div>
          )}
        </div>
      </div>

      {/* Spending Tracking */}
      <div className="mb-3">
        <h4 className="text-pink-400 font-semibold">Gastos</h4>
        <div className="text-xs">
          <div>Hoy: <span className="text-green-400">{dailySpent}</span> velas</div>
          <div>Total: <span className="text-blue-400">{totalSpent}</span> velas</div>
          {dailySpent > 500 && (
            <div className="text-yellow-300">🐋 Whale Daily Bonus!</div>
          )}
          {totalSpent > 1000 && (
            <div className="text-yellow-200">🏛️ Altar Sagrado Desbloqueado!</div>
          )}
        </div>
      </div>

      {/* Engagement Metrics */}
      <div className="mb-3">
        <h4 className="text-pink-400 font-semibold">Engagement</h4>
        <div className="text-xs">
          <div>Sesiones/Semana: {engagementMetrics.sessionsThisWeek}</div>
          <div>Desafíos: {engagementMetrics.challengesCompleted}</div>
          <div>Sesión Promedio: {engagementMetrics.avgSessionLength.toFixed(1)}min</div>
        </div>
      </div>

      {/* Controles de Debug */}
      <div className="border-t border-gray-600 pt-2">
        <h4 className="text-pink-400 font-semibold mb-2">Controles Debug</h4>
        <div className="grid grid-cols-2 gap-1">
          <button 
            onClick={checkFrustrationLevel}
            className="bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs"
          >
            Test Frustración
          </button>
          <button 
            onClick={checkMasteryLevel}
            className="bg-green-600 hover:bg-green-700 px-2 py-1 rounded text-xs"
          >
            Test Dominio
          </button>
          <button 
            onClick={() => adjustDifficulty(0.5)}
            className="bg-blue-600 hover:bg-blue-700 px-2 py-1 rounded text-xs"
          >
            Fácil (0.5x)
          </button>
          <button 
            onClick={() => adjustDifficulty(2.0)}
            className="bg-purple-600 hover:bg-purple-700 px-2 py-1 rounded text-xs"
          >
            Difícil (2.0x)
          </button>
          <button 
            onClick={() => trackSpending(100)}
            className="bg-yellow-600 hover:bg-yellow-700 px-2 py-1 rounded text-xs"
          >
            +100 Gasto
          </button>
          <button 
            onClick={resetDailySpending}
            className="bg-gray-600 hover:bg-gray-700 px-2 py-1 rounded text-xs"
          >
            Reset Diario
          </button>
        </div>
      </div>

      {/* Alertas Activas */}
      {(consecutiveLosses >= 3 || (consecutiveWins >= 5 && avgScore > 85)) && (
        <div className="border-t border-gray-600 pt-2 mt-2">
          <h4 className="text-red-400 font-semibold">🚨 Alertas Activas</h4>
          {consecutiveLosses >= 3 && (
            <div className="text-red-300 text-xs">😤 Sistema Anti-Frustración</div>
          )}
          {consecutiveWins >= 5 && avgScore > 85 && (
            <div className="text-green-300 text-xs">🏆 Detector de Dominio</div>
          )}
        </div>
      )}
    </div>
  )
}