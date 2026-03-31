export type fileDetails = {
    file_name: string,
    tenant_id: string,
    format: string,
    user_id: string,
    public_id: string
}

export type uploadStatus = {
    isSuccess: boolean,
    agentAcceptance: boolean,
    source: string
}

export class FileResponse {
    data: {
        fileData: fileDetails,
        uploadStatus: uploadStatus
    }
}