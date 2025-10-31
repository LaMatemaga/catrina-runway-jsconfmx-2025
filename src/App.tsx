import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import SplashScreen from './components/SplashScreen'
import MainMenu from './components/MainMenu'
import TestMenu from './components/TestMenu'
import SimpleTest from './components/SimpleTest'
import SimpleRunway from './components/SimpleRunway'
import RunwaySimple from './components/RunwaySimple'
import DresserScreen from './components/Dresser/DresserScreen'
import ChallengeScreen from './components/Challenge/ChallengeScreen'
import ChallengesListScreen from './components/Challenge/ChallengesListScreen'
import RunwayScreen from './components/Runway/RunwayScreen'
import GachaScreen from './components/Gacha/GachaScreen'
import CollectionScreen from './components/Collection/CollectionScreen'
import AchievementsScreen from './components/Achievements/AchievementsScreen'
import PetalsBackground from './components/UI/PetalsBackground'
import Toast from './components/UI/Toast'
import { useGameStore } from './store/gameStore'

function App() {
  console.log('App rendering')

  try {
    const { isFirstTime, allPieces } = useGameStore()
    
    console.log('Store accessed successfully, isFirstTime:', isFirstTime, 'allPieces:', allPieces.length)
    
    // Inicializar stack completo de Kiro - NIVEL MICTLÁN ACTIVADO
    // useAutoSave() // Reemplazado por Agent Hooks
    // useEventSystem() // Reemplazado por Agent Hooks  
    // useAchievements() // Reemplazado por Agent Hooks
    
    // Inicializar sistemas de Kiro
    useEffect(() => {
      const initializeKiroStack = async () => {
        try {
          // Inicializar MCP
          console.log('[Kiro] Inicializando MCP servers...')
          
          // Inicializar Steering Engine
          console.log('[Kiro] Inicializando Steering Engine...')
          const { SteeringEngine } = await import('./lib/kiro')
          SteeringEngine.getInstance()
          
          // Inicializar Agent Hooks
          console.log('[Kiro] Inicializando Agent Hooks...')
          const { initializeKiroHooks } = await import('./lib/kiro')
          const hooks = initializeKiroHooks()
          
          // Almacenar referencia global para uso en componentes
          ;(window as any).kiroHooks = hooks
          
          console.log('[Kiro] Stack completo inicializado - NIVEL MICTLÁN ACTIVO! 🏆')
          
        } catch (error) {
          console.error('[Kiro] Error inicializando stack:', error)
        }
      }
      
      initializeKiroStack()
    }, [])
    
    // Determinar si mostrar splash basado en si las piezas están cargadas
    const shouldShowSplash = isFirstTime || allPieces.length === 0

    return (
      <Router>
        <div className="min-h-screen relative overflow-hidden">
          <PetalsBackground />
          
          <Routes>
            <Route path="/" element={shouldShowSplash ? <SplashScreen /> : <MainMenu />} />
            <Route path="/menu" element={<MainMenu />} />
            <Route path="/test" element={<TestMenu />} />
            <Route path="/simple" element={<SimpleTest />} />
            <Route path="/dresser" element={<DresserScreen />} />
            <Route path="/challenges" element={<ChallengesListScreen />} />
            <Route path="/challenge/:challengeId" element={<ChallengeScreen />} />
            <Route path="/runway" element={<RunwayScreen />} />
            <Route path="/runway-simple" element={<RunwaySimple />} />
            <Route path="/runway-debug" element={<SimpleRunway />} />
            <Route path="/gacha" element={<GachaScreen />} />
            <Route path="/collection" element={<CollectionScreen />} />
            <Route path="/achievements" element={<AchievementsScreen />} />
          </Routes>
          
          <Toast />
        </div>
      </Router>
    )
  } catch (error) {
    console.error('Error in App component:', error)
    return (
      <div style={{ 
        minHeight: '100vh', 
        backgroundColor: '#ff0000', 
        color: 'white', 
        padding: '20px',
        fontSize: '18px'
      }}>
        <h1>ERROR EN APP COMPONENT</h1>
        <p>Error: {error instanceof Error ? error.message : 'Unknown error'}</p>
        <p>Revisa la consola para más detalles</p>
        <a href="/simple" style={{ color: 'yellow' }}>Ir a prueba simple</a>
      </div>
    )
  }
}

export default App