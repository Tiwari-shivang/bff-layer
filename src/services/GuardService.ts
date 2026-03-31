import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { AuthService } from "./AuthService";

@Injectable()
export class GuardService implements CanActivate{
    constructor(private authService: AuthService){}
    canActivate(executionContext: ExecutionContext): boolean{
        const request = executionContext.switchToHttp().getRequest();
        const headerCookies: string = request.headers['cookie'];
        const cookies: any = headerCookies.split(";").reduce((acc, curr) => {
            const[key, val] = curr.trim().split("=")
            acc[key] = val;
            return acc;
        }, {})
        console.log(cookies)
        const token = cookies.access_token;
        try{
            const user = this.authService.verifyToken(token);
            request.user = user;
            return true;
        }
        catch(e){
            console.log(e);
            throw new UnauthorizedException("Invalid token")
        }
    }
}