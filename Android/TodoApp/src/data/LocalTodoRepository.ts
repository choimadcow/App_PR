import AsyncStorage from "@react-native-async-storage/async-storage";
import { TodoItem } from "../domain/TodoItem";
import { TodoRepository } from "../domain/TodoRepository";

const STORAGE_KEY = "todoList";

export class LocalTodoRepository implements TodoRepository {
  async getAll(): Promise<TodoItem[]> {
    const todoList = await AsyncStorage.getItem(STORAGE_KEY);
    return todoList ? JSON.parse(todoList) : [];
  }
  async add(title: string): Promise<void> {
    const existTodos = await this.getAll();
    const todo: TodoItem = {
      id: `${Date.now()}`,
      title: title,
      isCompleted: false,
      createdAt: new Date(),
    };
    existTodos.push(todo);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(existTodos));
  }
  async delete(id: string): Promise<void> {
    const todoList = await this.getAll();
    const filteredList = todoList.filter((todo) => todo.id !== id);

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filteredList));
  }
  async toggleCompleted(id: string): Promise<void> {
    const todoList = await this.getAll();
    const updatedList = todoList.map((todo) => {
      return todo.id === id
        ? { ...todo, isCompleted: !todo.isCompleted }
        : todo;
    });

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
  }
}
