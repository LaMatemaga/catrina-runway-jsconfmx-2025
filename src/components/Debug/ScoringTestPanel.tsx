import React, { useState } from 'react'
import { useGameStore } from '../../store/gameStore'
import { calculateOutfitScore, getDifficultyInfo, getScoreRating } from '../../utils/scoring'
import challengesData from '../../data/challenges.json'
import type { Challenge } from '../../store/gameStore'

export const ScoringTestPanel: React.FC = () => {
  const { allPieces } = useGameStore()
  const [selectedChallenge, setSelectedChallenge] = useState((challengesData as Challenge[])[0])
  const [testResults, setTestResults] = useState<any>(null)

  const runScoringTest = () => {
    // Crear un outfit de prueba con piezas de alta rareza
    const testOutfit = [
      allPieces.find(p => p.slot === 'rostro' && p.rareza >= 4),
      allPieces.find(p => p.slot === 'cabello' && p.rareza >= 4),
      allPieces.find(p => p.slot === 'vestido' && p.rareza >= 4),
      allPieces.find(p => p.slot === 'calzado' && p.rareza >= 4),
      allPieces.find(p => p.slot === 'joyeria' && p.rareza >= 4),
      allPieces.find(p => p.slot === 'sombrero' && p.rareza >= 3),
      allPieces.find(p => p.slot === 'flores' && p.rareza >= 3),
      allPieces.find(p => p.slot === 'mascota' && p.rareza >= 3),
    ].filter(Boolean) as any[]

    const result = calculateOutfitScore(testOutfit, selectedChallenge)
    const difficultyInfo = getDifficultyInfo(selectedChallenge)
    const rating = getScoreRating(result.totalScore)

    setTestResults({
      outfit: testOutfit,
      score: result,
      difficulty: difficultyInfo,
      rating: rating
    })
  }

  const runMultipleDifficultyTest = () => {
    const results = (challengesData as Challenge[]).map(challenge => {
      // Outfit perfecto para cada desafío
      const perfectOutfit = allPieces
        .filter(p => p.rareza >= 4)
        .slice(0, 8)
        .filter(Boolean)

      const score = calculateOutfitScore(perfectOutfit, challenge)
      const difficulty = getDifficultyInfo(challenge)
      
      return {
        challengeId: challenge.id,
        difficulty: challenge.dificultad,
        difficultyName: difficulty.level,
        maxScore: score.totalScore,
        rating: getScoreRating(score.totalScore)
      }
    })

    console.table(results)
    setTestResults({ multiTest: results })
  }

  return (
    <div className="fixed bottom-4 left-4 bg-black/90 text-white p-4 rounded-lg text-xs max-w-md z-50 max-h-96 overflow-y-auto">
      <h3 className="text-yellow-400 font-bold mb-3">🎯 Sistema de Scoring - Test</h3>
      
      {/* Selector de Desafío */}
      <div className="mb-3">
        <label className="block text-pink-400 font-semibold mb-1">Desafío:</label>
        <select 
          value={selectedChallenge.id}
          onChange={(e) => setSelectedChallenge((challengesData as Challenge[]).find(c => c.id === e.target.value)!)}
          className="w-full bg-gray-800 text-white p-1 rounded text-xs"
        >
          {(challengesData as Challenge[]).map(challenge => (
            <option key={challenge.id} value={challenge.id}>
              {challenge.tema} (Dif. {challenge.dificultad})
            </option>
          ))}
        </select>
      </div>

      {/* Información del Desafío Seleccionado */}
      <div className="mb-3 bg-gray-800 p-2 rounded">
        <div className="text-purple-400 font-semibold">{getDifficultyInfo(selectedChallenge).level}</div>
        <div className="text-xs text-gray-300">{getDifficultyInfo(selectedChallenge).description}</div>
        <div className="text-xs mt-1">
          <span className="text-green-400">Perfecto: {getDifficultyInfo(selectedChallenge).scoreThresholds.perfect}+</span>
          <span className="text-blue-400 ml-2">Bueno: {getDifficultyInfo(selectedChallenge).scoreThresholds.good}+</span>
        </div>
      </div>

      {/* Controles */}
      <div className="grid grid-cols-1 gap-2 mb-3">
        <button 
          onClick={runScoringTest}
          className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded text-xs"
        >
          🧪 Test Outfit Perfecto
        </button>
        <button 
          onClick={runMultipleDifficultyTest}
          className="bg-purple-600 hover:bg-purple-700 px-3 py-2 rounded text-xs"
        >
          📊 Test Todas las Dificultades
        </button>
      </div>

      {/* Resultados */}
      {testResults && (
        <div className="border-t border-gray-600 pt-3">
          {testResults.multiTest ? (
            <div>
              <h4 className="text-green-400 font-semibold mb-2">Resultados Multi-Test:</h4>
              <div className="text-xs space-y-1 max-h-32 overflow-y-auto">
                {testResults.multiTest.map((result: any, index: number) => (
                  <div key={index} className="flex justify-between bg-gray-800 p-1 rounded">
                    <span>Dif.{result.difficulty} ({result.difficultyName})</span>
                    <span className={`font-bold ${
                      result.maxScore >= 95 ? 'text-yellow-300' :
                      result.maxScore >= 85 ? 'text-orange-300' :
                      result.maxScore >= 75 ? 'text-purple-300' :
                      result.maxScore >= 65 ? 'text-blue-300' :
                      'text-green-300'
                    }`}>
                      {result.maxScore.toFixed(1)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="text-xs text-gray-400 mt-2">
                ✅ Scores máximos con outfit perfecto por dificultad
              </div>
            </div>
          ) : (
            <div>
              <h4 className="text-green-400 font-semibold mb-2">Resultado del Test:</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Score Total:</span>
                  <span className={`font-bold text-lg`} style={{ color: testResults.rating.color }}>
                    {testResults.score.totalScore.toFixed(1)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Rating:</span>
                  <span className={`font-bold`} style={{ color: testResults.rating.color }}>
                    {testResults.rating.rating} ({'★'.repeat(testResults.rating.stars)})
                  </span>
                </div>
                <div className="text-xs">
                  <div className="text-gray-400">Criterios:</div>
                  {testResults.score.criteriaScores.map((criteria: any, index: number) => (
                    <div key={index} className="flex justify-between ml-2">
                      <span>{criteria.criterio}:</span>
                      <span>{criteria.score.toFixed(1)}</span>
                    </div>
                  ))}
                </div>
                <div className="text-xs">
                  <div className="text-gray-400">Bonuses:</div>
                  {testResults.score.bonuses.map((bonus: any, index: number) => (
                    <div key={index} className="flex justify-between ml-2 text-green-400">
                      <span>{bonus.name}:</span>
                      <span>+{bonus.value}</span>
                    </div>
                  ))}
                </div>
                <div className="text-xs text-gray-400">
                  Piezas usadas: {testResults.outfit.length}/8
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Información de Ayuda */}
      <div className="border-t border-gray-600 pt-2 mt-3 text-xs text-gray-400">
        <div>💡 Tips:</div>
        <div>• 100 puntos es casi imposible</div>
        <div>• Dificultad 6-7 requiere perfección</div>
        <div>• Balance dinámico afecta scores</div>
      </div>
    </div>
  )
}