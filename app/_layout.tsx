import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { ActivityIndicator } from "react-native";
export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    appFont: require("./../assets/images/fonts/Montserrat-Regular.ttf"),
    appFontBold: require("./../assets/images/fonts/Montserrat-Bold.ttf"),
  });
  if (!fontsLoaded) {
    return <ActivityIndicator />;
  }
  return <Stack />;
}
