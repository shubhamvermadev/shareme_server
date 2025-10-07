import { Injectable, NotFoundException } from '@nestjs/common';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class FileServiceService {
  private readonly baseDirectory = path.join(__dirname, '../../', 'public'); // Directory where files are stored
  
  
  constructor() {
    // Ensure the 'files' directory exists (optional, just for local testing)
    console.log("🚀 ~ FileService ~ baseDirectory:", this.baseDirectory)
    if (!fs.existsSync(this.baseDirectory)) {
      fs.mkdirSync(this.baseDirectory);
    }
  }

  // Get the full file path for a requested file
  getFile(fileName: string): string {
    const filePath = path.join(this.baseDirectory, fileName);
    if (!fs.existsSync(filePath)) {
      throw new NotFoundException('File not found');
    }
    return filePath;
  }
}
