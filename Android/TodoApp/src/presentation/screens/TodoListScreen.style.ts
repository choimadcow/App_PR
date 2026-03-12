import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: "100%",
  },
  list: {
    paddingVertical: 8,
  },
  flatList: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    color: "#8E8E93",
    fontSize: 16,
    fontWeight: "bold",
  },
  errorText: {
    color: "#FF453A",
    fontSize: 16,
  },
});
