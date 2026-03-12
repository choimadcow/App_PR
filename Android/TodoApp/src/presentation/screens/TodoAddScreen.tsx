import { useTodoStore } from "@/src/store/todoStore";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { styles } from "./TodoAddScreen.style";

export const TodoAddScreen = () => {
  const router = useRouter();
  const { add } = useTodoStore();
  const [title, setTitle] = useState<string>("");

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Text style={styles.textLabel}>할 일:</Text>
        <TextInput
          style={styles.textInput}
          value={title}
          onChangeText={setTitle}
        />
      </View>
      <View style={[styles.inputContainer, { alignSelf: "flex-end" }]}>
        <Pressable
          onPress={() => {
            router.back();
          }}
        >
          <Text
            style={[
              styles.textLabel,
              styles.button,
              { backgroundColor: "red" },
            ]}
          >
            취소
          </Text>
        </Pressable>
        <Pressable
          onPress={async () => {
            await add(title);
            router.back();
          }}
        >
          <Text
            style={[
              styles.textLabel,
              styles.button,
              { backgroundColor: "green" },
            ]}
          >
            등록
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
