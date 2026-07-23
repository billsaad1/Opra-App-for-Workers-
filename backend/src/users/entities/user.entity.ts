import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, OneToOne } from 'typeorm';
import { ProviderProfile } from './provider-profile.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  user_id: string;

  @Column({ length: 100 })
  full_name: string;

  @Column({ length: 15, unique: true })
  phone_number: string;

  @Column({ length: 10 })
  user_type: string; // 'customer', 'provider', 'agency'

  @Column({ length: 5, default: 'ar' })
  preferred_language: string;

  @Column({ default: false })
  is_verified: boolean;

  @CreateDateColumn()
  created_at: Date;

  @OneToOne(() => ProviderProfile, profile => profile.user)
  providerProfile: ProviderProfile;
}
