import CategoriesView from "@/components/categoriesView";
import { Input } from "@/components/ui/input";
import { SafeArea } from "@/components/ui/safe-area";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, View } from "react-native";

export default function Home() {
  const router = useRouter();
  const [searchContent, setSearchContent] = useState("");
  const [searching, setSearching] = useState(false);

  const handleSearch = () => {
    if (searching) return;
    setSearching(true);
    router.push(`/(tabs)/search?query=${searchContent}`);
  };

  const handleSearchEdit = (text: string) => {
    setSearchContent(text);
  };

  return (
    <SafeArea className={cn("bg-background", "h-full w-full", "flex", "p-3")}>
      <View className="py-6 flex-row">
        <Text className="text-foreground" variant={"h2"}>
          جامع كتب الأثر
        </Text>
      </View>
      <Input
        trailingIcon={
          searchContent && (
            <Pressable onPress={() => handleSearchEdit("")}>
              <Ionicons name="close-circle-outline" size={18} color="#71717a" />
            </Pressable>
          )
        }
        leadingIcon={
          <Pressable onPress={handleSearch}>
            <Ionicons
              className="border-r-hairline border-[#71717a] pr-3"
              name="search-outline"
              size={18}
              color="#71717a"
            />
          </Pressable>
        }
        placeholder="ابحث عن كتاب، أثر أو رجل"
        value={searchContent}
        onChangeText={handleSearchEdit}
        onSubmitEditing={handleSearch}
      />
      <Separator />
      <CategoriesView />
    </SafeArea>
  );
}
