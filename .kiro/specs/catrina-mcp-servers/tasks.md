# Implementation Plan

- [ ] 1. Set up project structure and extract shared data models
  - Create directory structure for three MCP server packages
  - Extract and convert shared data structures from `kiro.ts` (PlayerProfile, ChallengeDefinition, OpponentProfile)
  - Create base MCP server class with common functionality
  - _Requirements: 4.1, 4.3, 5.3_

- [ ] 1.1 Extract and convert shared data models from kiro.ts
  - Convert existing TypeScript interfaces to Python classes (PlayerProfile, ChallengeDefinition, OpponentProfile)
  - Preserve existing data structure format for API compatibility
  - Add JSON serialization matching current mcpClient response format
  - _Requirements: 5.3, 5.5_

- [ ] 1.2 Implement base MCP server framework
  - Create abstract base class for MCP servers with common methods
  - Implement MCP protocol handling and tool registration
  - Add error handling and logging infrastructure
  - _Requirements: 4.1, 4.4_

- [ ] 1.3 Set up package configuration files
  - Create setup.py files for each server package
  - Configure dependencies and entry points
  - Add package metadata and version management
  - _Requirements: 4.5_

- [ ] 2. Extract and convert Catrina Content Generator from kiro.ts
  - Convert mcpClient.generateChallengeResponse logic to Python MCP server
  - Extract and preserve all 8 cultural themes and Spanish descriptions
  - Convert opponent generation and dialogue systems
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [ ] 2.1 Convert challenge generation from generateChallengeResponse
  - Extract existing themes array and descriptions from kiro.ts
  - Convert detectFavoriteAttributes and generateContextualDescription methods
  - Preserve calculateAdaptiveDifficulty and generateBalancedCriteria logic
  - _Requirements: 1.1, 1.5_

- [ ] 2.2 Convert opponent generation from generateOpponentResponse
  - Extract existing opponent names arrays (elegant, traditional, modern, dark styles)
  - Convert generatePersonalityForStyle and generateContextualDialogue methods
  - Preserve generateAdaptiveStats algorithm with difficulty and style modifiers
  - _Requirements: 1.2, 1.3_

- [ ] 2.3 Implement narrative feedback tool
  - Create generate_narrative_feedback tool for player interactions
  - Add culturally appropriate language and Mexican tradition references
  - Implement context-aware feedback based on player performance
  - _Requirements: 1.3, 1.4_

- [ ] 2.4 Add content difficulty balancing
  - Implement balance_difficulty tool for dynamic content adjustment
  - Add integration with balance engine for coordinated difficulty scaling
  - Create content validation to ensure cultural authenticity
  - _Requirements: 1.5, 5.1_

- [ ]* 2.5 Write unit tests for content generation
  - Test cultural authenticity validation
  - Test Spanish language content generation
  - Test difficulty scaling algorithms
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [ ] 3. Extract and convert Catrina Balance Engine from SteeringEngine class
  - Convert complete SteeringEngine class with all 7 steering rules
  - Extract gacha rate adjustment logic from adjustGachaRatesResponse
  - Convert difficulty balancing from balanceChallengeDifficultyResponse
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [ ] 3.1 Convert gacha rate adjustment from adjustGachaRatesResponse
  - Extract existing pity system logic (soft at 75, hard at 90 pulls)
  - Convert whale behavior detection and VIP benefits (Bendición de Mictlán, Altar Sagrado)
  - Preserve rate calculation algorithms and bonus systems for new players
  - _Requirements: 2.2, 2.4_

- [ ] 3.2 Convert difficulty balancing from balanceChallengeDifficultyResponse
  - Extract existing frustration detection (3+ consecutive losses) and mitigation (15% reduction)
  - Convert mastery detection (5+ wins, 85+ avg score) and challenge increase (15%)
  - Preserve cultural feedback messages ("Los ancestros te bendicen...", "Los maestros te desafían...")
  - _Requirements: 2.1, 2.3_

- [ ] 3.3 Implement pity system calculator
  - Create calculate_pity_system tool with Genshin Impact style guarantees
  - Add soft and hard pity mechanics
  - Implement featured item guarantee system
  - _Requirements: 2.2, 2.5_

- [ ] 3.4 Implement reward optimization tool
  - Create optimize_rewards tool for engagement-based reward distribution
  - Add collection analysis for targeted rewards
  - Implement anti-frustration reward mechanisms
  - _Requirements: 2.5, 5.2_

- [ ]* 3.5 Write unit tests for balance engine
  - Test pity system mathematical accuracy
  - Test difficulty scaling algorithms
  - Test whale behavior detection
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [ ] 4. Extract and convert Catrina Analytics from AgentHooksSystem class
  - Convert complete AgentHooksSystem class with all 12 predefined hooks
  - Extract hook execution system with priority ordering and concurrency limits
  - Convert engagement calculation and metrics tracking systems
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ] 4.1 Convert behavior tracking from AgentHooksSystem.executeHooks
  - Extract existing hook execution logic with trigger filtering and priority sorting
  - Convert hook context generation and session ID management
  - Preserve hook history tracking (last 100 executions) and performance metrics
  - _Requirements: 3.1, 3.5_

- [ ] 4.2 Convert engagement analysis from calculateEngagementScore
  - Extract existing engagement calculation (duration/60 * 10 + actions * 2)
  - Convert engagement metrics storage and trend analysis from localStorage integration
  - Preserve actionable insight generation from hook results
  - _Requirements: 3.2, 3.5_

- [ ] 4.3 Convert churn prediction from comeback-system hook
  - Extract existing comeback system logic with 3/7/30 day absence thresholds
  - Convert churn risk indicators and early warning systems
  - Preserve comeback rewards (Catrina welcome, Ancestors call, Triumphant return)
  - _Requirements: 3.3, 3.4_

- [ ] 4.4 Implement improvement suggestion tool
  - Create suggest_improvements tool for game balance recommendations
  - Add data-driven optimization suggestions
  - Implement cross-server coordination for balance adjustments
  - _Requirements: 3.4, 5.4_

- [ ]* 4.5 Write unit tests for analytics server
  - Test data processing accuracy
  - Test churn prediction algorithms
  - Test privacy compliance measures
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ] 5. Implement server coordination preserving existing integration
  - Convert existing cross-system coordination from kiro.ts
  - Maintain data sharing format compatibility with current TypeScript client
  - Preserve unified configuration management from existing environment variables
  - _Requirements: 5.1, 5.2, 5.4, 5.5_

- [ ] 5.1 Implement cross-server data sharing
  - Create shared data exchange format and protocols
  - Add event-based communication between servers
  - Implement data consistency mechanisms
  - _Requirements: 5.1, 5.2, 5.5_

- [ ] 5.2 Replace simulation with real MCP servers in existing configuration
  - Ensure servers work with existing `.kiro/settings/mcp.json` configuration
  - Maintain compatibility with existing auto-approve tool list
  - Preserve environment variable handling (CONTENT_THEME, LANGUAGE, GAME_TYPE, etc.)
  - _Requirements: 4.1, 4.2, 4.3_

- [ ] 5.3 Package servers to match existing MCP configuration names
  - Package as catrina-content-generator@latest, catrina-balance-engine@latest, catrina-analytics@latest
  - Configure uvx compatibility to work with existing MCP server configuration
  - Add installation scripts that preserve existing functionality
  - _Requirements: 4.5_

- [ ]* 5.4 Write integration tests
  - Test server coordination and data sharing
  - Test Kiro IDE integration and MCP protocol compliance
  - Test end-to-end workflows with all three servers
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 5.1, 5.2, 5.4, 5.5_

- [ ] 6. Test conversion accuracy and deployment preparation
  - Verify that converted servers produce identical results to existing simulation
  - Validate that all cultural content and Spanish language elements are preserved
  - Test seamless replacement of simulation with real MCP servers
  - _Requirements: All requirements_

- [ ] 6.1 Verify cultural content preservation during conversion
  - Confirm all existing Spanish content and cultural references are preserved
  - Validate that Día de Muertos themes and feedback messages remain intact
  - Test that cultural authenticity from original implementation is maintained
  - _Requirements: 1.3, 1.4, 1.5_

- [ ] 6.2 Compare performance between simulation and real servers
  - Ensure real MCP servers match or improve upon simulation response times
  - Validate that concurrent request handling works as well as the original
  - Test that error handling preserves existing fallback mechanisms
  - _Requirements: 4.4, 5.4_

- [ ] 6.3 Document conversion process and deployment
  - Document how to switch from simulation to real MCP servers
  - Create troubleshooting guide for common conversion issues
  - Add migration guide for preserving existing game state and configuration
  - _Requirements: 4.1, 4.2, 4.5_