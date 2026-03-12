import { TodoItem } from "./TodoItem";

export interface TodoRepository {
  getAll(): Promise<TodoItem[]>;
  add(title: string): Promise<void>;
  delete(id: string): Promise<void>;
  toggleCompleted(id: string): Promise<void>;
}
