import React from 'react'
import { AIEvaluationSafety } from '@/components/ai-evaluation-safety/AIEvaluationSafety'
import dataSource from '@/product/sections/ai-evaluation-safety/data.json'

export default function AIEvaluationSafetyPage() {
    return (
        <div className="h-full">
            <AIEvaluationSafety
                systemHealth={dataSource.systemHealth as any}
                performanceMetrics={dataSource.performanceMetrics as any}
                promptVersions={dataSource.promptVersions as any}
                consistencyChecks={dataSource.consistencyChecks as any}
                confidenceMetrics={dataSource.confidenceMetrics as any}
                safetyChecks={dataSource.safetyChecks as any}
                onOptimizePrompt={(promptId) => {
                    console.log('Optimize prompt:', promptId)
                }}
                onViewDetails={(type, id) => {
                    console.log('View details:', type, id)
                }}
            />
        </div>
    )
}
