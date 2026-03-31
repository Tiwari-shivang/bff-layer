import { Controller, Get, Inject, Post, Req, Res } from "@nestjs/common";
import { agentClient } from "src/config/agentLayer";
import { FileResponse } from "src/DTOs/FileResponses";

@Controller()
export class fileController {
    constructor(@Inject('beClient') private beClient) { }
    @Post("/file")
    async uploadFile(@Req() req) {
        const fileData: any = await this.beClient.post("/file/upload",
            req,
            {
                headers: {
                    ...req.headers,
                },
                maxContentLength: Infinity,
                maxBodyLength: Infinity
            }
        )
        const requestBody = {
            "file_name": fileData.data.file_name,
            "tenant_id": fileData.data.tenant_id,
            "format": fileData.data.format,
            "source": fileData.data.source,
            "user_id": fileData.data.user_id,
            "public_id": fileData.data.public_id
        }
        const uploadStatus = await agentClient.post("/agent/kb-handler", requestBody)
        const fileUploadResponse: FileResponse = {
            data: {
                fileData: {
                    file_name: fileData.data.file_name,
                    tenant_id: fileData.data.tenant_id,
                    format: fileData.data.format,
                    user_id: fileData.data.user_id,
                    public_id: fileData.data.public_id
                },
                uploadStatus: {
                    isSuccess: uploadStatus.data.is_success,
                    agentAcceptance: uploadStatus.data.is_success,
                    source: fileData.data.source
                }
            }
        }
        return fileUploadResponse;
    }

    @Get("/file")
    async getAllKbs(){
        const resp = await this.beClient.get("/file/get-all")
        return resp.data;
    }
}