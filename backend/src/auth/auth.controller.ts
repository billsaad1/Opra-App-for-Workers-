import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('request-otp')
  requestOtp(@Body('phone_number') phoneNumber: string) {
    if (!phoneNumber) {
      return { success: false, message: 'Phone number is required' };
    }
    this.authService.requestOtp(phoneNumber);
    return { success: true, message: 'OTP requested. Check server logs.' };
  }

  @HttpCode(HttpStatus.OK)
  @Post('verify-otp')
  verifyOtp(
    @Body('phone_number') phoneNumber: string,
    @Body('otp') otp: string,
    @Body('full_name') fullName?: string,
    @Body('user_type') userType?: string,
  ) {
    return this.authService.verifyOtpAndLogin(phoneNumber, otp, fullName, userType);
  }
}
