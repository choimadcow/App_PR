import { create } from "zustand";
import { LocalTodoRepository } from "../data/LocalTodoRepository";
import { TodoItem } from "../domain/TodoItem";

interface TodoState {
  todos: TodoItem[];
  isFetching: boolean;
  isLoading: boolean;
  error: string | null;
}

interface TodoActions {
  fetchTodos(): Promise<void>;
  add(title: string): Promise<void>;
  toggleCompleted(id: string): Promise<void>;
  delete(id: string): Promise<void>;
}

export type TodoStore = TodoState & TodoActions;

const repository = new LocalTodoRepository();

export const useTodoStore = create<TodoStore>((set, get) => ({
  todos: [],
  isFetching: false,
  isLoading: false,
  error: null,

  // Actions
  fetchTodos: async () => {
    set({ isFetching: true, error: null });
    try {
      const todos: TodoItem[] = await repository.getAll();
      set({ todos });
    } catch (e) {
      console.error(e);
      set({ error: "목록을 불러오는데 실패." });
    } finally {
      set({ isFetching: false });
    }
  },
  add: async (title: string) => {
    set({ isLoading: true, error: null });
    try {
      await repository.add(title);
      await get().fetchTodos();
    } catch (e) {
      console.error(e);
      set({ error: "할 일 추가중 오류발생" });
    } finally {
      set({ isLoading: false });
    }
  },
  toggleCompleted: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await repository.toggleCompleted(id);
      await get().fetchTodos();
    } catch (e) {
      console.error(e);
      set({ error: "할일 업데이트 실패." });
    } finally {
      set({ isLoading: false });
    }
  },
  delete: async (id: string) => {
    set({ isLoading: true, error: null });

    try {
      await repository.delete(id);
      await get().fetchTodos();
    } catch (e) {
      console.error(e);
      set({ error: "할일 삭제 실패." });
    } finally {
      set({ isLoading: false });
    }
  },
}));
