import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateTaskDDto {
  @ApiProperty({ example: 'Build auth system' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'Implement JWT with refresh token', required: false })
  @IsString()
  @IsOptional()
  description?: string;
}
