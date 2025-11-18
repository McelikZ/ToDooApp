import { StyleSheet } from "react-native";
import { spacing, fonts, radius, colors } from "../../theme/index";

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.backgroundDark,
  },
  headerContainer: {
    flex: 0.3,
    justifyContent: "center",
    flexDirection: "row",
    paddingTop: spacing.medium,
  },
  contentContainer: {
    flex: 5.7,
    flexDirection: "row",
    justifyContent: "center",
    width: "100%",
  },

  dateText: {
    color: "white",
    fontSize: fonts.sizes.mediumLarge,
    fontWeight: "bold",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.large,
  },
  emptyText: {
    fontSize: fonts.sizes.extraLarge,
    fontWeight: "bold",
    color: "#fff",
    marginTop: spacing.medium,
    textAlign: "center",
  },
  emptySubText: {
    fontSize: fonts.sizes.medium,
    color: "#e0e0e0",
    marginTop: spacing.small,
    textAlign: "center",
  },
});
