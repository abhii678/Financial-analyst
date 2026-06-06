import React, { createContext, useContext, useState, ReactNode } from 'react';
import { aiApi } from '@/services/api';
import { useLocation } from 'react-router-dom';

export interface ChatMessage {
    id: string;
    type: 'user' | 'assistant';
    content: string;
    timestamp: string;
    reasoningChain?: any[];
    dataCitations?: any[];
    confidenceScore?: number;
}

interface ChatContextType {
    messages: ChatMessage[];
    isOpen: boolean;
    isLoading: boolean;
    toggleChat: () => void;
    sendMessage: (content: string) => Promise<void>;
    clearHistory: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const location = useLocation();

    const toggleChat = () => setIsOpen(prev => !prev);

    const clearHistory = () => setMessages([]);

    const sendMessage = async (content: string) => {
        const userMessage: ChatMessage = {
            id: `msg-${Date.now()}`,
            type: 'user',
            content,
            timestamp: new Date().toISOString(),
        };

        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
            // Context capture
            const context = {
                currentPath: location.pathname,
                timestamp: new Date().toISOString(),
                // Add more context here as needed (e.g. selected portfolio, stock)
            };

            const history = messages.map(msg => ({
                role: msg.type,
                content: msg.content
            }));

            const response = await aiApi.chat(content, history, context);

            const aiMessage: ChatMessage = {
                id: `msg-${Date.now() + 1}`,
                type: 'assistant',
                content: response.data.response,
                timestamp: new Date().toISOString(),
                confidenceScore: 0.95, // Backend doesn't return this yet, mock for now
            };

            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error('Failed to send message:', error);
            const errorMessage: ChatMessage = {
                id: `error-${Date.now()}`,
                type: 'assistant',
                content: `Error: ${error instanceof Error ? error.message : String(error)}`,
                timestamp: new Date().toISOString(),
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ChatContext.Provider value={{
            messages,
            isOpen,
            isLoading,
            toggleChat,
            sendMessage,
            clearHistory
        }}>
            {children}
        </ChatContext.Provider>
    );
}

export function useChat() {
    const context = useContext(ChatContext);
    if (context === undefined) {
        throw new Error('useChat must be used within a ChatProvider');
    }
    return context;
}
