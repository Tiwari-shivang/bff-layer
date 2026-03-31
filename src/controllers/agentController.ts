import { Body, Controller, Get, NotFoundException, Post, Req, Res, UseGuards } from "@nestjs/common";
import { agentClient } from "src/config/agentLayer";
import { AgentCreate, AllAgentsResponse, ChatAgent } from "src/DTOs/AgentCreateDTO";
import { GuardService } from "src/services/GuardService";

@Controller("/agent")
export class AgentController {
    @UseGuards(GuardService)
    @Post("")
    async createAgent(@Req() req, @Body() data: AgentCreate) {
        const claims = req.user;
        const requestBody = {
            "name": data.name,
            "goals": data.goals,
            "tenant_id": claims.user.tenantId,
            "personlity": data.personality
        }
        const createdAgent = await agentClient.post("/agent", requestBody);
        return createdAgent.data;
    }

    @UseGuards(GuardService)
    @Get("")
    async getAllAgents(@Req() req) {
        const claims = req.user;
        try {
            const allAgents = await agentClient.get(`/agent/${claims.user.tenantId}`);
            return allAgents.data;
        }
        catch(e){
            throw new NotFoundException("Not found");
        }
    }

    @UseGuards(GuardService)
    @Post("/chat")
    async chatAgent(@Body() data: ChatAgent, @Req() req){
        const claims = req.user;
        console.log(claims)
        const requestBody = {
            message: data.message,
            tenant_id: claims.user.tenantId
        }
        console.log("request: ", requestBody);
        const agentResponse = await agentClient.post("/agent/chat", requestBody);
        return agentResponse.data;
    }

}