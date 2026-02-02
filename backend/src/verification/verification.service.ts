import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class VerificationService {
    private readonly logger = new Logger(VerificationService.name);

    async verifyIdentity(nin: string, bvn: string): Promise<any> {
        this.logger.log(`Starting verification for NIN: ${nin}`);

        // Step 1: Lookup NIN
        const ninData = await this.lookupNIN(nin);

        // Step 2: Is NIN Valid?
        if (!ninData || !ninData.isValid) {
            this.logger.error(`NIN Validation Failed for ${nin}`);
            return { status: 'FAILED', reason: 'Invalid NIN' };
        }

        this.logger.log(`NIN Validated. Proceeding to BVN Lookup.`);

        // Step 3: Lookup BVN
        const bvnData = await this.lookupBVN(bvn);

        if (!bvnData) {
            this.logger.error(`BVN Lookup Failed for ${bvn}`);
            return { status: 'FAILED', reason: 'BVN Not Found' };
        }

        // Step 4: Compare Authoritative Data
        const isMatch = this.compareData(ninData, bvnData);

        if (isMatch) {
            this.logger.log('Identity Verified Successfully');
            return { status: 'SUCCESS', data: { ninData, bvnData } };
        } else {
            this.logger.warn('Identity Verification Failed: Data Mismatch');
            console.log('console something (Data Mismatch)'); // As requested by user
            return { status: 'FAILED', reason: 'Data Mismatch' };
        }
    }

    private async lookupNIN(nin: string): Promise<any> {
        // Mock API Call
        if (nin === '12345678901') {
            return { isValid: true, firstName: 'John', lastName: 'Doe', dob: '1990-01-01' };
        }
        return { isValid: false };
    }

    private async lookupBVN(bvn: string): Promise<any> {
        // Mock API Call
        if (bvn === '22222222222') {
            return { firstName: 'John', lastName: 'Doe', dob: '1990-01-01' };
        }
        // Mock Mismatch Case
        if (bvn === '33333333333') {
            return { firstName: 'Jane', lastName: 'Doe', dob: '1992-05-05' };
        }
        return null;
    }

    private compareData(ninData: any, bvnData: any): boolean {
        // Simple comparison logic
        return (
            ninData.firstName.toLowerCase() === bvnData.firstName.toLowerCase() &&
            ninData.lastName.toLowerCase() === bvnData.lastName.toLowerCase() &&
            ninData.dob === bvnData.dob
        );
    }
}
