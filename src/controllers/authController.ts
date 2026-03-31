import { Body, Controller, Inject, Post, Res, UnauthorizedException } from "@nestjs/common";

@Controller("/auth")
export class AuthController {
    constructor(@Inject('beClient') private beClient) { }
    @Post("/login")
    async login(@Body() requestBody, @Res() res) {
        try {
            const resp = await this.beClient.post("/auth/login", requestBody);
            const cookies = resp.headers['set-cookie']
            res.setHeader('set-cookie', cookies)
            const response = {
                message: resp.data.message,
            }
            return res.status(200).json(response);
        }
        catch (e) {
            console.log(e)
            throw new UnauthorizedException("Invalid creds")
        }
    }

    @Post("/signup")
    async signup(@Body() requestBody, @Res() res) {
        try {
            const resp = await this.beClient.post("/auth/signup", requestBody);
            const cookies = resp.headers['set-cookie']
            res.setHeader('set-cookie', cookies)
            const response = {
                message: resp.data.message,
            }
            return res.status(200).json(response);
            
        }
        catch (e) {
            throw new UnauthorizedException("Invalid creds")
        }
    }
}