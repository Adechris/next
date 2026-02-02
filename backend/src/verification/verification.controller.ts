import { Controller, Post, Body } from '@nestjs/common';
import { VerificationService } from './verification.service';

@Controller('verification')
export class VerificationController {
    constructor(private readonly verificationService: VerificationService) { }

    @Post('verify')
    async verify(@Body() body: { nin: string; bvn: string }) {
        return this.verificationService.verifyIdentity(body.nin, body.bvn);
    }
}
