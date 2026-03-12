import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: "#2C2C2E",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    flexDirection: "row",
    alignItems: "center",
    // iOS 그림자
    boxShadow: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    // Android 그림자
    elevation: 3,
  },
  toggleButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#0A84FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  toggleButtonCompleted: {
    backgroundColor: "#0A84FF",
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  title: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
  },
  titleCompleted: {
    color: "#8E8E93",
    textDecorationLine: "line-through",
  },
  deleteButton: {
    padding: 4,
  },
  deleteText: {
    color: "#FF453A",
    fontSize: 14,
  },
});
