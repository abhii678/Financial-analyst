import React, { useState } from 'react'
import { AIAnalyst } from '@/components/ai-analyst/AIAnalyst'
import dataSource from '@/product/sections/ai-analyst/data.json'
import type { ChatMessage } from '@/product/sections/ai-analyst/types'
import { aiApi } from '@/services/api'

export default function AIAnalystPage() {
    const [messages, setMessages] = useState<ChatMessage[]>(dataSource.sampleMessages as ChatMessage[])
    const [isLoading, setIsLoading] = useState(false)

    const handleSendMessage = async (message: string) => {
        const userMessage: ChatMessage = {
            id: `msg-${Date.now()}`,
            type: 'user',
            content: message,
            timestamp: new Date().toISOString(),
        }

        setMessages(prev => [...prev, userMessage])
        setIsLoading(true)

        try {
            // Prepare history for API
            const history = messages.map(msg => ({
                role: msg.type,
                content: msg.content
            }));

            const response = await aiApi.chat(message, history);

            const aiMessage: ChatMessage = {
                id: `msg-${Date.now() + 1}`,
                type: 'assistant',
                content: response.data.response,
                // In a real app, backend would return these. For now we use the text response.
                reasoningChain: [],
                dataCitations: [],
                confidenceScore: 0.95,
                timestamp: new Date().toISOString(),
            }
            setMessages(prev => [...prev, aiMessage])
        } catch (error) {
            console.error('Failed to get AI response:', error);
            const errorMessage: ChatMessage = {
                id: `msg-${Date.now() + 1}`,
                type: 'assistant',
                content: "I apologize, but I'm having trouble connecting to the server. Please try again later.",
                timestamp: new Date().toISOString(),
            }
            setMessages(prev => [...prev, errorMessage])
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="h-[calc(100vh-8rem)]">
            <AIAnalyst
                messages={messages}
                conversations={dataSource.conversations}
                onSendMessage={handleSendMessage}
                onSelectConversation={(id) => {
                    console.log('Select conversation:', id)
                }}
                onCreateConversation={() => {
                    console.log('Create conversation')
                }}
                isLoading={isLoading}
            />
        </div>
    )
}
