import { View, ViewProps } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function Screen({ style, children, ...rest }: ViewProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[{ flex: 1, paddingTop: insets.top, backgroundColor: "#0b1210" }, style]}
      {...rest}
    >
      {children}
    </View>
  );
}