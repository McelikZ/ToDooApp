import { StyleSheet } from "react-native";
import { colors, fonts, radius, spacing } from "../../theme/index";

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
  },
  headerContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-end",
    width: "100%",
    borderRadius: radius.small,
  },
  contentContainer: {
    flex: 7,
    alignItems: "center",
    justifyContent: "center",
  },

  innerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },

  textContainer: {
    flex: 1,
  },
  buttonContainer: {
    alignItems: "flex-start",
    justifyContent: "flex-start",
    width: 325,
    height: 100,
    backgroundColor: colors.secondary,
    borderRadius: radius.mediumLarge,
    borderWidth: 1,
    borderColor: colors.textPrimary,
    margin: spacing.tiny,
    padding: spacing.small,
  },
  itemTitle: {
    marginVertical: spacing.tiny,
    fontSize: fonts.sizes.mediumLarge,
    textAlign: "left",
    color: colors.textPrimary,
    fontWeight: "bold",
  },
  itemDate: {
    marginVertical: spacing.medium,
    fontSize: fonts.sizes.medium,
    textAlign: "left",
    color: colors.textPrimary,
    fontWeight: "bold",
  },
  todayStyle: {
    fontSize: fonts.sizes.large,
    textAlign: "left",
    fontWeight: "bold",
    color: colors.dateText,
    marginVertical: spacing.tiny,
    marginHorizontal: spacing.small,
    marginLeft: spacing.mediumLarge,
  },
  todayDateStyle: {
    fontSize: fonts.sizes.large,
    textAlign: "left",
    fontWeight: "bold",
    color: colors.background,
    marginVertical: spacing.tiny,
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
