# AI Analyst Section Specification

## Overview
The AI Analyst section provides a conversational interface for asking natural language questions about market trends, stock analysis, portfolio performance, and financial data. It uses LLM-based reasoning chains with DSPy to provide context-aware, reliable financial insights.

## Key Features

### 1. Conversational Interface
- **Chat Interface**: Clean, modern chat UI with message history
- **Context Awareness**: Maintains conversation context across multiple queries
- **Multi-turn Conversations**: Support for follow-up questions and clarifications
- **Message Types**: User questions, AI responses, reasoning chains, data citations
- **Streaming Responses**: Real-time streaming of AI responses for better UX

### 2. Query Capabilities
- **Market Analysis**: Questions about market trends, sector performance, economic indicators
- **Stock Analysis**: Individual stock analysis, comparisons, price predictions
- **Portfolio Insights**: Portfolio performance analysis, risk assessment, optimization suggestions
- **Financial Indicators**: Explanation of technical indicators, their meaning, and implications
- **Data Queries**: Natural language queries about historical data, correlations, patterns
- **Comparative Analysis**: Compare multiple stocks, sectors, or time periods

### 3. Reasoning Chains
- **Transparent Reasoning**: Display the AI's reasoning process
- **Step-by-Step Analysis**: Show how conclusions are reached
- **Data Citations**: Reference specific data points, indicators, or sources
- **Confidence Scores**: Indicate confidence level in responses
- **Alternative Scenarios**: Present multiple perspectives when appropriate

### 4. Context Integration
- **Portfolio Context**: Access to user's portfolio data for personalized insights
- **Market Data Integration**: Real-time and historical market data
- **Indicator Integration**: Access to computed financial indicators
- **Historical Context**: Reference to past conversations and analyses
- **User Preferences**: Remember user's investment style, risk tolerance, interests

### 5. Response Features
- **Structured Responses**: Tables, charts, lists when appropriate
- **Code/Formulas**: Display calculations and formulas when explaining metrics
- **Visualizations**: Generate charts or suggest visualizations
- **Actionable Insights**: Provide specific recommendations when requested
- **Caveats and Warnings**: Include disclaimers and risk warnings

## User Flows

### Primary Flow: Ask Financial Question
1. User opens AI Analyst
2. Types a natural language question about stocks/market/portfolio
3. AI processes query, retrieves relevant data, generates reasoning chain
4. User sees response with reasoning steps and data citations
5. User asks follow-up question for clarification
6. AI maintains context and provides refined answer

### Secondary Flow: Portfolio Analysis
1. User asks "How is my portfolio performing?"
2. AI retrieves portfolio data, calculates metrics
3. AI provides analysis with reasoning chain
4. User asks "What should I optimize?"
5. AI provides optimization suggestions with rationale

### Tertiary Flow: Stock Comparison
1. User asks "Compare AAPL and MSFT"
2. AI retrieves data for both stocks, computes indicators
3. AI provides side-by-side comparison with reasoning
4. User asks "Which is better for long-term?"
5. AI provides analysis considering long-term factors

## Design Requirements
- **Chat-First Design**: Clean, focused chat interface similar to modern AI assistants
- **Message Bubbles**: Distinct styling for user vs AI messages
- **Reasoning Display**: Collapsible reasoning chains for transparency
- **Data Citations**: Inline citations to data sources
- **Loading States**: Smooth loading indicators during AI processing
- **Error Handling**: Graceful error messages with retry options
- **Mobile Optimized**: Touch-friendly interface for mobile devices

## Response Types
1. **Text Responses**: Natural language explanations
2. **Data Tables**: Structured data comparisons
3. **Charts/Graphs**: Visual data representations
4. **Lists**: Bulleted or numbered lists of insights
5. **Code Blocks**: Formulas, calculations, code snippets
6. **Citations**: References to data sources, indicators

## Technical Requirements
- **DSPy Integration**: Use DSPy for prompt optimization and reasoning chains
- **Context Retrieval**: Efficient retrieval of relevant market/portfolio data
- **Streaming Support**: Real-time response streaming
- **Conversation Persistence**: Save conversation history
- **Rate Limiting**: Handle API rate limits gracefully
- **Error Recovery**: Retry logic for failed requests
