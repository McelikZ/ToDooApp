import { StyleSheet } from "react-native";
import { colors, fonts, radius, spacing } from "../../theme/index";

export default StyleSheet.create({
  mainContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },

  contentContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 4,
    width: "100%",
    height: "100%",
  },

  pickCategoryContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    width: "95%",
    marginBottom: spacing.medium,
  },
  footerContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginBottom: spacing.medium,
  },
  addNewTask: {
    textAlign: "center",
    textAlignVertical: "center",
    marginTop: spacing.xxxlarge,
    marginBottom: spacing.medium,
    width: "100%",
    height: "15%",
    fontSize: fonts.sizes.xlarge,
    color: colors.tealGreen,
  },
  categoryText: {
    marginTop: spacing.medium,
    fontSize: fonts.sizes.large,
    color: colors.deepTeal,
    paddingVertical: spacing.tiny,
    paddingHorizontal: spacing.mediumLarge,
    alignSelf: "flex-start",
  },
});
