import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService{
    constructor(private jwtService: JwtService){}
    verifyToken(token: string){
        try{
            console.log(token);
            const decoded = this.jwtService.verify(token);
            return decoded;
        }
        catch(e){
            console.log(e)
            throw new UnauthorizedException("Invalid token");
        }
    }
}