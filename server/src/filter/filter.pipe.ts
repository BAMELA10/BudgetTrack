import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import { ZodType } from 'zod';
import qs from 'qs';

@Injectable()
export class FilterPipe implements PipeTransform {
  constructor(private schema: ZodType) {}

  transform(value: string, metadata: ArgumentMetadata) {
    try {
      const queryObject = qs.parse(value);
      return this.schema.parse(queryObject);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      throw new BadRequestException('Validation Query failed');
    }
  }
}
