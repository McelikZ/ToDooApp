import React, { useState } from "react";
import { View, Image, ActivityIndicator } from "react-native";

const CustomImage = ({
  source,
  containerStyle = {},
  imageStyle = {},
  placeholderSource = null,
  resizeMode = "contain",
  accessibilityLabel = "",
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <View style={containerStyle}>
      {loading && !error && <ActivityIndicator size="small" color="#999" />}
      <Image
        source={error ? placeholderSource : source}
        style={imageStyle}
        resizeMode={resizeMode}
        onLoadEnd={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
        accessible={true}
        accessibilityLabel={accessibilityLabel}
      />
    </View>
  );
};

export default CustomImage;
