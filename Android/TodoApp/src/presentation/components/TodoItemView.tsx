import { TodoItem } from "@/src/domain/TodoItem";
import { Pressable, Text, View } from "react-native";
import { styles } from "./TodoItemView.style";

interface TodoItemProp {
  todo: TodoItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItemView = ({ todo, onToggle, onDelete }: TodoItemProp) => {
  return (
    <View style={styles.card}>
      <Pressable
        style={[
          styles.toggleButton,
          todo.isCompleted && styles.toggleButtonCompleted,
        ]}
        onPress={() => onToggle(todo.id)}
      >
        {todo.isCompleted && <Text style={styles.checkmark}>✓</Text>}
      </Pressable>
      <Text style={[styles.title, todo.isCompleted && styles.titleCompleted]}>
        {todo.title}
      </Text>
      <Pressable style={styles.deleteButton} onPress={() => onDelete(todo.id)}>
        <Text style={styles.deleteText}>삭제</Text>
      </Pressable>
    </View>
  );
};
