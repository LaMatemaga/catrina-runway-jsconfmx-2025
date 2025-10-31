# Design Document

## Overview

The Catrina MCP Servers are Python implementations that extract and convert the existing sophisticated game logic from `src/lib/kiro.ts` into proper MCP servers. The current TypeScript implementation includes a complete MCPClient simulation, SteeringEngine class, and AgentHooksSystem that need to be converted to Python while preserving all existing functionality, algorithms, and cultural theming.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Kiro IDE Environment"
        K[Kiro Assistant]
        C[MCP Configuration]
    end
    
    subgraph "MCP Servers"
        CG[Catrina Content Generator]
        BE[Catrina Balance Engine] 
        AN[Catrina Analytics]
    end
    
    subgraph "Game Data"
        GD[Game Database]
        CF[Config Files]
        PD[Player Data]
    end
    
    K --> CG
    K --> BE
    K --> AN
    C --> CG
    C --> BE
    C --> AN
    
    CG --> GD
    BE --> GD
    AN --> PD
    
    CG -.-> BE
    BE -.-> AN
    AN -.-> CG
```

### Server Communication Pattern

Each MCP server operates as an independent process that communicates with Kiro through the Model Context Protocol. Servers can optionally share data through JSON files and coordinate through event-based messaging.

## Components and Interfaces

### 1. Catrina Content Generator

**Purpose**: Extract and convert the existing content generation logic from `mcpClient.generateChallengeResponse` and related methods

**Core Tools** (preserving existing API):
- `generate_challenge`: Convert existing challenge generation with themes like "Danza de las Almas Perdidas", "Ceremonia del Eclipse Lunar"
- `generate_opponent`: Extract opponent generation logic with personality system and adaptive stats
- `generate_narrative_feedback`: Convert contextual dialogue generation system
- `balance_difficulty`: Extract difficulty calculation algorithms from `calculateAdaptiveDifficulty`

**Existing Features to Preserve**:
- 8 predefined cultural themes with Spanish descriptions
- Favorite attributes detection algorithm (`detectFavoriteAttributes`)
- Contextual description generation (`generateContextualDescription`)
- Balanced criteria generation with weight normalization
- Adaptive stats generation based on difficulty and style

### 2. Catrina Balance Engine

**Purpose**: Extract and convert the existing SteeringEngine class and balance logic from `kiro.ts`

**Core Tools** (preserving existing API):
- `adjust_gacha_rates`: Convert existing gacha rate logic with pity system (soft at 75, hard at 90 pulls)
- `balance_challenge_difficulty`: Extract difficulty balancing with 15% adjustments and cultural feedback messages
- `calculate_pity_system`: Convert existing pity calculations with Genshin Impact style mechanics
- `optimize_rewards`: Extract reward optimization logic from steering rules

**Existing Features to Preserve**:
- Complete SteeringEngine with 7 steering rules (frustration_detection, mastery_detection, collection_balance, etc.)
- Pity system with pullsSinceLegendary tracking and rate bonuses
- Whale behavior detection with VIP benefits and Altar Sagrado unlocking
- Comeback system with 3/7/30 day thresholds and appropriate rewards
- Balance health calculation and engagement metrics

### 3. Catrina Analytics

**Purpose**: Extract and convert the existing AgentHooksSystem class and analytics logic from `kiro.ts`

**Core Tools** (preserving existing API):
- `track_player_behavior`: Convert existing hook execution system with 12 predefined hooks
- `analyze_engagement`: Extract engagement score calculation (duration + actions based)
- `predict_churn_risk`: Convert comeback system logic for churn prediction
- `suggest_improvements`: Extract improvement suggestions from hook results

**Existing Features to Preserve**:
- Complete AgentHooksSystem with 12 hooks (frustration-mitigation, mastery-detection, gacha-pity-soft-legendary, etc.)
- Hook priority system (low/medium/high/critical) with execution ordering
- Concurrent execution limits (max 5 hooks) and timeout handling (30s)
- Hook history tracking (last 100 executions) with performance metrics
- Engagement score calculation and metrics storage in localStorage
- Session ID generation and context management

## Data Models

### Shared Data Structures

```python
# Player Profile
{
    "player_id": "string",
    "level": "integer",
    "collection_size": "integer", 
    "preferred_style": "string",
    "play_history": {
        "consecutive_wins": "integer",
        "consecutive_losses": "integer",
        "total_challenges": "integer",
        "gacha_pulls": "integer",
        "last_legendary": "integer"
    },
    "spending_pattern": {
        "total_spent": "integer",
        "daily_spend": "integer",
        "whale_status": "boolean"
    }
}

# Challenge Definition
{
    "challenge_id": "string",
    "theme": "string",
    "difficulty": "float",
    "requirements": {
        "slots": ["array of required clothing slots"],
        "style_preference": "string",
        "color_scheme": "string"
    },
    "cultural_elements": {
        "tradition": "string",
        "symbolism": "string",
        "historical_context": "string"
    }
}

# Opponent Profile
{
    "opponent_id": "string",
    "name": "string",
    "backstory": "string",
    "difficulty_rating": "float",
    "style_preferences": ["array"],
    "dialogue": {
        "intro": "string",
        "victory": "string", 
        "defeat": "string"
    }
}
```

### Configuration Schema

```python
# Server Configuration
{
    "content_theme": "dia-de-muertos",
    "language": "es|en",
    "game_type": "fashion-gacha",
    "balance_mode": "adaptive|static",
    "analytics_mode": "real-time|batch",
    "cultural_validation": "boolean",
    "difficulty_range": {
        "min": "float",
        "max": "float"
    }
}
```

## Error Handling

### Error Categories

1. **Configuration Errors**: Invalid environment variables or missing settings
2. **Data Validation Errors**: Malformed input data or missing required fields
3. **Cultural Validation Errors**: Content that fails authenticity checks
4. **Balance Calculation Errors**: Mathematical errors in difficulty or rate calculations
5. **Analytics Processing Errors**: Issues with data analysis or prediction algorithms

### Error Response Format

```python
{
    "error": {
        "code": "string",
        "message": "string", 
        "details": "object",
        "suggestions": ["array of strings"]
    }
}
```

### Fallback Strategies

- **Content Generation**: Fall back to template-based generation if AI generation fails
- **Balance Calculations**: Use static fallback values if adaptive algorithms fail
- **Analytics**: Provide basic metrics if advanced analysis fails
- **Cross-Server Communication**: Operate independently if coordination fails

## Testing Strategy

### Unit Testing

- **Content Generation**: Test cultural authenticity, language correctness, difficulty scaling
- **Balance Engine**: Test mathematical accuracy of pity systems and difficulty calculations  
- **Analytics**: Test data processing accuracy and prediction algorithm performance
- **MCP Protocol**: Test tool registration, parameter validation, and response formatting

### Integration Testing

- **Server Coordination**: Test data sharing and event coordination between servers
- **Kiro Integration**: Test MCP protocol compliance and tool execution
- **Configuration Management**: Test environment variable handling and validation
- **Error Propagation**: Test error handling across server boundaries

### Performance Testing

- **Response Time**: Ensure tool calls complete within 2 seconds for real-time use
- **Memory Usage**: Monitor memory consumption during extended operation
- **Concurrent Requests**: Test handling of multiple simultaneous tool calls
- **Data Processing**: Test analytics processing with large player datasets

### Cultural Validation Testing

- **Content Review**: Manual review of generated Spanish content by native speakers
- **Cultural Accuracy**: Validation of Día de Muertos references and traditions
- **Sensitivity Testing**: Ensure content is respectful and educational
- **Localization Testing**: Test content generation in both Spanish and English

## Implementation Considerations

### Technology Stack

- **Language**: Python 3.8+ for broad compatibility
- **MCP Framework**: Use official MCP Python SDK
- **Data Storage**: JSON files for configuration, SQLite for analytics data
- **AI Integration**: OpenAI API or local models for content generation
- **Package Management**: Standard Python packaging with setuptools

### Deployment Strategy

- **Distribution**: Publish to PyPI as separate packages
- **Versioning**: Semantic versioning with coordinated releases
- **Dependencies**: Minimal dependencies to reduce installation complexity
- **Platform Support**: Cross-platform compatibility (Windows, macOS, Linux)

### Security Considerations

- **Data Privacy**: No persistent storage of sensitive player data
- **API Security**: Secure handling of AI service API keys
- **Input Validation**: Comprehensive validation of all tool parameters
- **Error Information**: Avoid exposing internal system details in error messages