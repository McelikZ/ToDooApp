import { StyleSheet } from "react-native";

export default StyleSheet.create({
  defaultButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15, 
    paddingHorizontal: 20, 
    width: 300, 
    backgroundColor: "#007AFF",
    borderRadius: 8,
    margin: 5,
  },
  defaultButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  defaultButtonImageStyle: {
    width: 200,
    height: 200,
  },
});
