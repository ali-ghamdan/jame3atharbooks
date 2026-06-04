import { Button } from "@/components/ui/button";
import { SafeArea } from "@/components/ui/safe-area";
import { Text } from "@/components/ui/text";
import { loadProgress } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";

export default function Reading() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    loadProgress().then((session) => {
      if (session) {
        router.replace(
          `/bookView?book_id=${session.book_id}&narration_id=${session.narration_id}`,
        );
      } else {
        setChecking(false);
      }
    });
  }, []);

  if (checking) return null;

  return (
    <SafeArea className={cn("bg-background", "h-full w-full", "flex-1", "p-3")}>
      <View className="flex-1 justify-center items-center gap-4">
        <Text variant={"h3"}>لم تقرأ أي أثر بعد</Text>
        <Text variant={"muted"}>
          اختر كتاباً أو أثراً من الرئيسية لبدء القراءة
        </Text>
        <Button onPress={() => router.push("/(tabs)")}>
          الذهاب إلى الرئيسية
        </Button>
      </View>
    </SafeArea>
  );
}
