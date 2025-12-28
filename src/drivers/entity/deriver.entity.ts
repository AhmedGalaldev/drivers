import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('drivers')
export class Driver {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  driverId: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  fullName: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column()
  nationalId: string;

  @Column()
  dateOfBirth: string;

  @Column()
  age: number;

  @Column()
  gender: string;

  @Column()
  address: string;

  @Column()
  city: string;

  @Column()
  postalCode: string;

  @Column()
  licenseNumber: string;

  @Column()
  licenseType: string;

  @Column()
  licenseIssueDate: string;

  @Column()
  licenseExpiryDate: string;

  @Column()
  carBrand: string;

  @Column()
  carModel: string;

  @Column()
  carYear: string;

  @Column()
  carColor: string;

  @Column()
  plateNumber: string;

  @Column()
  status: string;

  @Column()
  hireDate: string;

  @Column()
  totalTrips: number;

  @Column('float')
  rating: number;

  @Column('float')
  totalRevenue: number;

  @Column()
  commissionRate: string;

  @Column()
  lastTripDate: string;

  @Column()
  violations: number;

  @Column()
  emergencyContact: string;

  @Column()
  bloodType: string;

  @Column()
  salary: number;

  @Column()
  insuranceNumber: string;
}
