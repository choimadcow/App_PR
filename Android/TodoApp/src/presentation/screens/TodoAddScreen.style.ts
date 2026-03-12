import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    flexDirection: "column",
    gap: 20,
    height: "100%",
  },
  inputContainer: {
    flexDirection: "row",
    gap: 16,
  },
  textLabel: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    flexShrink: 0,
  },
  textInput: {
    backgroundColor: "lightgray",
    borderRadius: 4,
    height: 25,
    width: "100%",
  },
  button: {
    width: 50,
    height: 30,
    textAlign: "center",
    verticalAlign: "middle",
    borderRadius: 4,
  },
});
