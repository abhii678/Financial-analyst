import React from 'react'
import { ReportsCenter } from '@/components/reports-center/ReportsCenter'
import dataSource from '@/product/sections/reports-center/data.json'

export default function ReportsCenterPage() {
    return (
        <div className="h-full">
            <ReportsCenter
                reports={dataSource.reports as any}
                templates={dataSource.templates as any}
                schedules={dataSource.schedules as any}
                onGenerateReport={(templateId, options) => {
                    console.log('Generate report:', templateId, options)
                }}
                onViewReport={(reportId) => {
                    console.log('View report:', reportId)
                }}
                onDownloadReport={(reportId) => {
                    console.log('Download report:', reportId)
                }}
                onDeleteReport={(reportId) => {
                    console.log('Delete report:', reportId)
                }}
                onCreateSchedule={() => {
                    console.log('Create schedule')
                }}
                onEditSchedule={(scheduleId) => {
                    console.log('Edit schedule:', scheduleId)
                }}
                onDeleteSchedule={(scheduleId) => {
                    console.log('Delete schedule:', scheduleId)
                }}
            />
        </div>
    )
}
