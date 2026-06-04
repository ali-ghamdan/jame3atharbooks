import { Breadcrumbs, useBreadcrumb } from "@/components/breadcrumbs";
import { NarrationContent } from "@/components/narrationContentView";
import NarratorCardView from "@/components/narratorCardView";
import { SafeArea } from "@/components/ui/safe-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Text } from "@/components/ui/text";
import { narrationType } from "@/lib/fake";
import getNarration from "@/lib/getNarration";
import { bookType } from "@/lib/listBooks";
import { saveProgress } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { LayoutChangeEvent, ScrollView, View } from "react-native";

export default function Index() {
  const router = useRouter();
  const { book_id, narration_id } = useLocalSearchParams<{
    book_id?: string;
    narration_id?: string;
  }>();
  const scrollViewRef = useRef<ScrollView>(null);
  const narratorsCoords = useRef<{ [key: number]: number }>({});
  const [bookId] = useState(+(book_id || 1));
  const [narrationId] = useState(+(narration_id || 1));
  const [status, setStatus] = useState<"loading" | "result" | "not_found">(
    !book_id ? "not_found" : "loading",
  );
  const [narration, setNarration] = useState<
    narrationType & { book: bookType }
  >();
  useBreadcrumb(
    narration ? `${narration.book.title} - أثر ${narrationId}` : "الكتاب",
  );

  const onNarratorCardLayout = (id: number, ev: LayoutChangeEvent) => {
    const layout = ev.nativeEvent.layout;
    narratorsCoords.current[id] = layout.y;
  };

  const handleNarratorPress = (id: number) => {
    if (scrollViewRef.current) {
      const y = narratorsCoords.current[id];
      if (!y) return;
      scrollViewRef.current.scrollTo({ y, animated: true });
    }
  };

  const handleNarratorCardPress = (id: number) => {
    router.push(`/narratorView?id=${id}`);
  };

  useEffect(() => {
    if (status === "loading") {
      getNarration(+bookId, +narrationId)
        .then(async (narration) => {
          if (narration) {
            setNarration(narration);
            await saveProgress({
              book_id: +bookId,
              narration_id: +narrationId,
            });
            setStatus("result");
          } else {
            setStatus("not_found");
          }
        })
        .catch((err) => {
          console.error(err);
          setStatus("not_found");
        });
    }
  }, [bookId, narrationId]);

  return (
    <SafeArea
      className={cn("bg-background", "h-full w-full", "flex-1", "p-3", "gap-6")}
    >
      <Breadcrumbs />
      {status === "loading" ? (
        <View className="flex-1 gap-4 p-1">
          <Skeleton className="w-1/2 h-6" />
          <Skeleton className="w-3/4 h-4" />
          <View className="gap-3 mt-2">
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-3/4 h-4" />
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-1/2 h-4" />
          </View>
        </View>
      ) : status === "not_found" ? (
        <View className="flex-1 justify-center items-center">
          <Text variant={"h3"}>لم يتم العثور على الأثر</Text>
        </View>
      ) : (
        <>
          <View>
            <Text variant={"h4"}>{narration?.book.title}</Text>
            <Text variant={"muted"}>{narration?.subject}</Text>
          </View>
          <ScrollView className="p-1">
            {narration && (
              <NarrationContent
                content={narration.content}
                onNarratorPress={handleNarratorPress}
                fontSize={16}
              />
            )}
          </ScrollView>
          <Tabs className="max-h-[40%]" defaultValue="narrators">
            <TabsList>
              <TabsTrigger
                icon={
                  <Ionicons
                    name="chevron-forward-outline"
                    size={18}
                    color="#71717a"
                  />
                }
                value="back"
                onPress={() => {
                  // TODO: go to previous narration.
                }}
              >
                السابق
              </TabsTrigger>
              <TabsTrigger value="narrators">الرواة</TabsTrigger>
              <TabsTrigger
                value="forward"
                onPress={() => {
                  // TODO: go to next narration.
                }}
              >
                <Text className="text-sm text-muted-foreground">التالي</Text>
                <Ionicons
                  name="chevron-back-outline"
                  size={18}
                  color="#71717a"
                />
              </TabsTrigger>
            </TabsList>
            <TabsContent value="narrators">
              <ScrollView ref={scrollViewRef} persistentScrollbar>
                <View className="gap-6 mb-10 flex-1">
                  {narration?.narratorsIds?.map((id, i) => (
                    <NarratorCardView
                      key={i}
                      id={id}
                      onLayout={onNarratorCardLayout}
                      onPress={() => handleNarratorCardPress(id)}
                    />
                  ))}
                </View>
              </ScrollView>
            </TabsContent>
          </Tabs>
        </>
      )}
    </SafeArea>
  );
}
