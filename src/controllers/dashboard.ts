import { Controller, Get, Req, Res } from "@nestjs/common";
import { agentClient } from "src/config/agentLayer";
import { beClient } from "src/config/beLayer";
import { DashboardResponse, document, starred } from "src/DTOs/DashboardResponse";

@Controller("/dashboard")
export class dashboardController {
    @Get("")
    async getDashboardData(@Req() req, @Res() res) {
        const cookie = req.headers.cookie;
        const statsRes = await beClient.get("/dashboard/stats", {
            headers: {
                cookie: cookie
            }
        });
        const starredRes = await agentClient.get("/agent/bookmarks/abc");

        const kbsRes = await beClient.get("/file/get-all", {
            headers: {
                cookie: cookie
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