import { Controller, Get, Inject, Req, Res, UseGuards } from "@nestjs/common";
import { agentClient } from "src/config/agentLayer";
import { beClient } from "src/config/beLayer";
import { DashboardResponse, document, starred } from "src/DTOs/DashboardResponse";
import { GuardService } from "src/services/GuardService";

@Controller("/dashboard")
export class dashboardController {
    constructor(@Inject('beClient')private beClient){}
    @UseGuards(GuardService)
    @Get("")
    async getDashboardData(@Req() req, @Res() res) {
        const statsRes = await this.beClient.get("/dashboard/stats");
        const starredRes = await agentClient.get("/agent/bookmarks/abc", {
            headers: {
                Cookie: req.headers.cookie
            }
        });

        const kbsRes = await this.beClient.get("/file/get-all", {
            headers: {
                Cookie: req.headers.cookie
            }
        })

        const customizedKBRes: document[] = kbsRes.data.map(obj => ({
            id: obj.id,
            tenant_id: obj.tenant.id,
            fileType: obj.fileType,
            fileName: obj.fileName,
            createdAt: obj.createdAt
        }))

        const response: DashboardResponse = {
            stats: statsRes.data,
            starred: starredRes.data,
            documents: customizedKBRes
        }
        return res.send(response)
    }
}