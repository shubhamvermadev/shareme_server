import { Controller, Get, Param, Res, NotFoundException } from '@nestjs/common';
import { FileServiceService } from './file-service.service';
import { Response } from 'express';

@Controller('files')
export class FileServiceController {
  constructor(private readonly fileService: FileServiceService) {}

  // Endpoint to download a file
  @Get('download/:fileName')
  async downloadFile(@Param('fileName') fileName: string, @Res() res: Response) {
    try {
      const filePath = this.fileService.getFile(fileName);
      return res.sendFile(filePath); // This will send the file as a download
    } catch (error) {
      throw new NotFoundException(error.message); // If file is not found, return 404
    }
  }
}
