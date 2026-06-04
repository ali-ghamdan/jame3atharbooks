import { BreadcrumbProvider } from "@/components/breadcrumbs";
import { DirectionProvider } from "@/components/ui/direction-provider";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { Stack } from "expo-router";
import { I18nManager } from "react-native";
import "../global.css";

I18nManager.forceRTL(true);

export default function RootLayout() {
  return (
    <BreadcrumbProvider>
      <ThemeProvider defaultTheme="system">
        <DirectionProvider defaultDirection="rtl">
          <Stack screenOptions={{ headerShown: false }} />
        </DirectionProvider>
      </ThemeProvider>
    </BreadcrumbProvider>
  );
}
