export class AgentCreate{
    goals: string
    name: string
    personality: string
}

export class AllAgentsResponse {
    id: string
    goals: string
    prompt: string
    tenant_id: string
    name: string
    personality: string
}

export class ChatAgent{
    message: string
}