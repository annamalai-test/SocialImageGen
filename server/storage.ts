import type { ExportRequest } from "@shared/schema";

export interface IStorage {
  // Image upload storage (temporary in-memory storage for uploaded images)
  saveUploadedImage(imageData: Buffer, filename: string): Promise<string>;
  getUploadedImage(filename: string): Promise<Buffer | undefined>;
}

export class MemStorage implements IStorage {
  private images: Map<string, Buffer>;

  constructor() {
    this.images = new Map();
  }

  async saveUploadedImage(imageData: Buffer, filename: string): Promise<string> {
    this.images.set(filename, imageData);
    return `/uploads/${filename}`;
  }

  async getUploadedImage(filename: string): Promise<Buffer | undefined> {
    return this.images.get(filename);
  }
}

export const storage = new MemStorage();
