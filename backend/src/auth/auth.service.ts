import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  // In-memory store for OTPs for MVP. Real app would use Redis.
  private otps = new Map<string, string>();

  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async requestOtp(phoneNumber: string): Promise<void> {
    // Generate a 4 digit OTP
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    this.otps.set(phoneNumber, otp);

    // Log OTP to console instead of sending SMS (MVP requirement)
    this.logger.log(`OTP for ${phoneNumber}: ${otp}`);
  }

  async verifyOtpAndLogin(phoneNumber: string, otp: string, fullName?: string, userType?: string): Promise<{ access_token: string; user: User }> {
    const storedOtp = this.otps.get(phoneNumber);

    if (!storedOtp || storedOtp !== otp) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }

    // OTP is valid, clear it
    this.otps.delete(phoneNumber);

    let user = await this.usersRepository.findOne({ where: { phone_number: phoneNumber } });

    if (!user) {
      if (!fullName || !userType) {
        throw new UnauthorizedException('User not found. fullName and userType required for registration.');
      }

      // Register new user
      user = this.usersRepository.create({
        phone_number: phoneNumber,
        full_name: fullName,
        user_type: userType,
        is_verified: false,
      });
      await this.usersRepository.save(user);
    }

    const payload = { sub: user.user_id, phone_number: user.phone_number, user_type: user.user_type };

    return {
      access_token: await this.jwtService.signAsync(payload),
      user: user,
    };
  }
}
