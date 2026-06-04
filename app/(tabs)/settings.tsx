import { SafeArea } from "@/components/ui/safe-area";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { View } from "react-native";

export default function Settings() {
  return (
    <SafeArea
      className={cn("bg-background", "h-full w-full", "flex", "p-3")}
    >
      <View className="py-6">
        <Text className="text-foreground" variant={"h3"}>
          الإعدادات
        </Text>
      </View>
      <View className="gap-4">
        <Text variant={"muted"}>
          قريبًا: إعدادات حجم الخط، الوضع الليلي، والمزيد.
        </Text>
      </View>
    </SafeArea>
  );
}
