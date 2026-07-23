import { Entity, Column, PrimaryColumn, OneToOne, JoinColumn, ManyToOne } from 'typeorm';
import { User } from './user.entity';

@Entity('provider_profiles')
export class ProviderProfile {
  @PrimaryColumn('uuid')
  provider_id: string;

  @OneToOne(() => User, user => user.providerProfile)
  @JoinColumn({ name: 'provider_id' })
  user: User;

  @Column('uuid', { nullable: true })
  agency_id: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'agency_id' })
  agency: User;

  @Column({ length: 50 })
  main_category: string;

  @Column({ type: 'text', nullable: true })
  identity_document_url: string;

  @Column({ type: 'numeric', precision: 3, scale: 2, default: 5.0 })
  average_rating: number;

  @Column({ type: 'numeric', precision: 10, scale: 2, default: 0.00 })
  wallet_balance: number;
}
