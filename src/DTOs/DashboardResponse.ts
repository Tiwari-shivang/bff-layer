export type starred = {
    tenant_id: string,
    query_message: string,
    agent_response: string,
    agent: string,
    time: string
}

export type document = {
    id: string,
    tenant_id: string,
    fileType: string,
    fileName: string,
    createdAt: string
}
export type stats = {
    totalEmployees: number,
    newPositions: number,
    totalKbs: number,
    newResignations: number,
    totalRetentions: number,
    newRetentions: number,
    avgAttendancePerc: string
}

export class DashboardResponse{
    stats: stats
    starred: starred[]
    documents: document[]
}