import { Stack, useRouter } from "expo-router";
import { Pressable, Text } from "react-native";

const colors = {
  background: "#1C1C1E",
  header: "#1C1C1E",
  text: "#FFFFFF",
  brand: "#0A84FF",
};

export default function RootLayout() {
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.header },
        headerTintColor: colors.text,
        headerTitleStyle: { color: colors.text },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="List"
        options={{
          title: "할 일 목록",
          headerLargeTitleStyle: { color: colors.text, fontWeight: "black" },
          headerRight: () => (
            <Pressable
              onPress={() => router.push("/Create")}
              style={{ alignSelf: "center" }}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text
                style={{
                  color: colors.brand,
                  fontSize: 28,
                  paddingHorizontal: 12,
                  paddingBottom: 5,
                }}
              >
                +
              </Text>
            </Pressable>
          ),
        }}
      />
      <Stack.Screen name="Create" options={{ title: "Todo 추가" }} />
    </Stack>
  );
}
