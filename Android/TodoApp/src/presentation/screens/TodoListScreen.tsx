import { useTodoStore } from "@/src/store/todoStore";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { FlatList, Text, View } from "react-native";
import { TodoItemView } from "../components/TodoItemView";
import { styles } from "./TodoListScreen.style";

export const TodoListScreen = () => {
  const {
    todos,
    isFetching,
    error,
    fetchTodos,
    toggleCompleted,
    delete: deleteTodo,
  } = useTodoStore();

  useFocusEffect(
    useCallback(() => {
      fetchTodos();
    }, [fetchTodos]),
  );

  if (isFetching) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>{"로딩중"}</Text>
      </View>
    );
  }
  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{`${error}`}</Text>
      </View>
    );
  }
  if (todos.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>{"등록된 TODO가 없습니다"}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.flatList}
        data={todos}
        keyExtractor={(todo) => todo.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TodoItemView
            todo={item}
            onToggle={toggleCompleted}
            onDelete={deleteTodo}
          />
        )}
      />
    </View>
  );
};
