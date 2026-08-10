import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Transaction as TransactionInterface } from '@budget-tracker/shared';
import {
  Transaction,
  TransactionDocument,
} from './schemas/transaction.schema';
import { CreateTransactionDto, UpdateTransactionDto } from './dto/transaction.dto';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectModel(Transaction.name)
    private readonly transactionModel: Model<TransactionDocument>,
  ) {}

  private toInterface(doc: TransactionDocument): TransactionInterface {
    return {
      id: doc._id.toString(),
      amount: doc.amount,
      description: doc.description,
      category: doc.category,
      type: doc.type,
      date: doc.date,
    };
  }

  async findAll(): Promise<TransactionInterface[]> {
    const docs = await this.transactionModel.find().sort({ date: -1 }).exec();
    return docs.map((doc) => this.toInterface(doc));
  }

  async findOne(id: string): Promise<TransactionInterface> {
    const doc = await this.transactionModel.findById(id).exec();
    if (!doc) {
      throw new NotFoundException(`Transaction with id "${id}" not found`);
    }
    return this.toInterface(doc);
  }

  async create(dto: CreateTransactionDto): Promise<TransactionInterface> {
    const doc = await this.transactionModel.create(dto);
    return this.toInterface(doc);
  }

  async update(
    id: string,
    dto: UpdateTransactionDto,
  ): Promise<TransactionInterface> {
    const doc = await this.transactionModel
      .findByIdAndUpdate(id, dto, { new: true })
      .exec();
    if (!doc) {
      throw new NotFoundException(`Transaction with id "${id}" not found`);
    }
    return this.toInterface(doc);
  }

  async remove(id: string): Promise<void> {
    const result = await this.transactionModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Transaction with id "${id}" not found`);
    }
  }
}
