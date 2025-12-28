import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Driver } from './entity/deriver.entity';
import { Readable } from 'stream';

const csv = require('csv-parser');

@Injectable()
export class DriversService {
  private readonly BATCH_SIZE = 500;

  constructor(
    @InjectRepository(Driver)
    private readonly driverRepo: Repository<Driver>,
  ) {}

  async create(buffer: Buffer): Promise<number> {
    const rows = await this.parseCsv(buffer);
    const drivers = rows.map(this.mapRowToDriver);
    return this.saveDriversInBatches(drivers);
  }

  private parseCsv(buffer: Buffer): Promise<Record<string, string>[]> {
    return new Promise((resolve, reject) => {
      const content = buffer.toString('utf8').replace(/^\uFEFF/, '');
      const rows: Record<string, string>[] = [];

      const stream = Readable.from(content).pipe(csv());

      stream.on('data', (row) => {
        const cleanRow: Record<string, string> = {};
        for (const key in row) {
          cleanRow[key.trim()] = row[key]?.trim();
        }

        if (!cleanRow['Driver ID']) return;

        rows.push(cleanRow);
      });

      stream.on('end', () => resolve(rows));
      stream.on('error', reject);
    });
  }

  private mapRowToDriver(row: Record<string, string>): Driver {
    return this.driverRepo.create({
      driverId: row['Driver ID'],
      firstName: row['First Name'],
      lastName: row['Last Name'],
      fullName: row['Full Name'],
      email: row['Email'],
      phone: row['Phone'],
      nationalId: row['National ID'],
      dateOfBirth: row['Date of Birth'],
      age: parseInt(row['Age']) || 0,
      gender: row['Gender'],
      address: row['Address'],
      city: row['City'],
      postalCode: row['Postal Code'],
      licenseNumber: row['License Number'],
      licenseType: row['License Type'],
      licenseIssueDate: row['License Issue Date'],
      licenseExpiryDate: row['License Expiry Date'],
      carBrand: row['Car Brand'],
      carModel: row['Car Model'],
      carYear: row['Car Year'],
      carColor: row['Car Color'],
      plateNumber: row['Plate Number'],
      status: row['Status'],
      hireDate: row['Hire Date'],
      totalTrips: parseInt(row['Total Trips']) || 0,
      rating: parseFloat(row['Rating']) || 0,
      totalRevenue: parseFloat(row['Total Revenue']) || 0,
      commissionRate: row['Commission Rate'],
      lastTripDate: row['Last Trip Date'],
      violations: parseInt(row['Violations']) || 0,
      emergencyContact: row['Emergency Contact'],
      bloodType: row['Blood Type'],
      salary: parseFloat(row['Salary']) || 0,
      insuranceNumber: row['Insurance Number'],
    });
  }

  private async saveDriversInBatches(drivers: Driver[]): Promise<number> {
    let inserted = 0;
    const batch: Driver[] = [];

    for (const driver of drivers) {
      batch.push(driver);
      if (batch.length >= this.BATCH_SIZE) {
        await this.driverRepo.save(batch);
        inserted += batch.length;
        batch.length = 0;
      }
    }

    if (batch.length) {
      await this.driverRepo.save(batch);
      inserted += batch.length;
    }

    return inserted;
  }

  async getAllDrivers(): Promise<Driver[]> {
    return this.driverRepo.find();
  }

  async getDriverById(id: number): Promise<Driver> {
    const driver = await this.driverRepo.findOne({ where: { id } });
    if (!driver) {
      throw new NotFoundException(`Driver with id ${id} not found`);
    }
    return driver;
  }

  async updateDriver(id: number, data: Partial<Driver>): Promise<Driver> {
    const driver = await this.getDriverById(id);
    Object.assign(driver, data);
    return this.driverRepo.save(driver);
  }

  async deleteDriver(id: number): Promise<void> {
    const driver = await this.getDriverById(id);
    await this.driverRepo.remove(driver);
  }
}
