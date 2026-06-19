export interface IRepository<T> {
  getById(id: string): Promise<T | null>;
  getAll(filters?: Record<string, any>): Promise<T[]>;
  create(data: Omit<T, 'id'>): Promise<T>;
  update(id: string, data: Partial<T>): Promise<void>;
  delete(id: string): Promise<void>;
}
