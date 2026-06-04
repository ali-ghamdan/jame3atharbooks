import { Breadcrumbs, useBreadcrumb } from "@/components/breadcrumbs";
import NarratorCardView, { NarratorType } from "@/components/narratorCardView";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SafeArea } from "@/components/ui/safe-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Text } from "@/components/ui/text";
import getNarrator from "@/lib/getNarrator";
import { cn } from "@/lib/utils";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { toOrdinal } from "n2words/ar-SA";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, View } from "react-native";

export default function Index() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const [narrator, setNarrator] = useState<NarratorType>();
  useBreadcrumb(narrator?.name || "الراوي");
  const [status, setStatus] = useState<"loading" | "not_found" | "result">(
    "loading",
  );
  const [isOpen, setIsOpen] = useState(false);

  const handleToggleTahzeebelkamal = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    let cancelled = false;
    getNarrator(+id)
      .then((data) => {
        if (cancelled) return;
        if (!data) setStatus("not_found");
        else {
          setNarrator(data);
          setStatus("result");
        }
      })
      .catch((err) => {
        if (cancelled) return;
        console.error(err);
        setStatus("not_found");
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (status === "loading" || !narrator) {
    return (
      <SafeArea className={cn("bg-background", "h-full w-full", "flex", "p-3")}>
        <Breadcrumbs />
        <ScrollView>
          <Card>
            <CardHeader>
              <Skeleton className="w-2/3 h-8" />
              <Skeleton className="w-1/2 h-5 mt-2" />
            </CardHeader>
            <CardContent>
              <View className="flex-row justify-around gap-5">
                <View className="gap-5 items-start">
                  <View className="gap-1">
                    <Skeleton className="w-16 h-4" />
                    <Skeleton className="w-24 h-4" />
                  </View>
                  <View className="gap-1">
                    <Skeleton className="w-12 h-4" />
                    <Skeleton className="w-20 h-4" />
                  </View>
                </View>
                <View className="gap-5 items-start">
                  <View className="gap-1">
                    <Skeleton className="w-14 h-4" />
                    <Skeleton className="w-20 h-4" />
                  </View>
                  <View className="gap-1">
                    <Skeleton className="w-12 h-4" />
                    <Skeleton className="w-16 h-5 rounded-md" />
                  </View>
                </View>
              </View>
            </CardContent>
          </Card>
        </ScrollView>
      </SafeArea>
    );
  }

  return (
    <SafeArea
      className={cn(
        "bg-background", // background color
        "h-full w-full", // full screen size
        "flex-1",
        "p-3",
      )}
    >
      <Breadcrumbs />
      <View>
        <Card>
          <CardHeader>
            <CardTitle>{narrator.name}</CardTitle>
            <CardDescription>
              {narrator.konia} • {narrator.nassab}
            </CardDescription>
          </CardHeader>
          <Separator />
          <CardContent>
            <View className="flex-row justify-around gap-5">
              <View className="flex gap-5 items-start">
                <View>
                  <Text variant={"large"}>
                    {narrator.higribirthyear ? "الميلاد" : "مكان المعيش"}
                  </Text>
                  <Text variant={"muted"}>
                    {narrator.higribirthyear
                      ? `${narrator.higribirthyear} هـ (${narrator.liveat})`
                      : `${narrator.liveat}`}
                  </Text>
                </View>
                <View>
                  <Text variant={"large"}>الطبقة</Text>
                  <Text variant={"muted"}>
                    {(narrator.tabaka &&
                      toOrdinal(+narrator.tabaka, { gender: "feminine" })) ||
                      narrator.tabaka}
                  </Text>
                </View>
              </View>
              <View className="flex gap-5 items-start">
                <View>
                  <Text variant={"large"}>
                    {narrator.higrideathyear ? "الوفاة" : "مكان الوفاة"}
                  </Text>
                  <Text variant={"muted"}>
                    {narrator.higrideathyear
                      ? `${narrator.higrideathyear} هـ (${narrator.deadat})`
                      : `${narrator.deadat}`}
                  </Text>
                </View>
                <View>
                  <Text variant={"large"}>الرتبة</Text>
                  <Text
                    className="bg-secondary px-1 py-0.5 rounded-md"
                    variant={"muted"}
                  >
                    {narrator.rotba}
                  </Text>
                </View>
              </View>
            </View>
          </CardContent>
          <CardFooter className="justify-between">
            {narrator.tahzeebelkamal?.trim()?.split?.("\n")?.length > 1 && (
              <Pressable onPress={handleToggleTahzeebelkamal}>
                <Text className="underline" variant={"muted"}>
                  تهذيب الكمال
                </Text>
              </Pressable>
            )}
          </CardFooter>
        </Card>
      </View>
      <View className="mt-1 flex-1">
        <Tabs className="flex-1 h-3/5" defaultValue="teachers">
          <TabsList>
            <TabsTrigger value="teachers">المشايخ</TabsTrigger>
            <TabsTrigger value="students">التلاميذ</TabsTrigger>
            <TabsTrigger value="ruling">الجرح والتعديل</TabsTrigger>
          </TabsList>
          <TabsContent value="teachers" className="flex-1">
            <ScrollView className="flex-1">
              <View className="gap-3">
                {narrator.teachers.map((teacherId) => (
                  <NarratorCardView
                    key={teacherId}
                    id={teacherId}
                    onLayout={() => {}}
                  />
                ))}
              </View>
            </ScrollView>
          </TabsContent>
          <TabsContent value="students" className="flex-1">
            <ScrollView className="flex-1">
              <View className="gap-3">
                {narrator.students.map((studentId) => (
                  <NarratorCardView
                    key={studentId}
                    id={studentId}
                    onLayout={() => {}}
                  />
                ))}
              </View>
            </ScrollView>
          </TabsContent>
          <TabsContent value="ruling" className="flex-1">
            <ScrollView className="flex-1">
              {narrator.jarhandadala.map((data, i) => (
                <View key={i}>
                  <Text>
                    <Text className="font-semibold">قال {data.name}:</Text>
                    <Text className="text-base" variant="muted">
                      {" "}
                      {data.opinion}
                      {!data.opinion.endsWith(".") && "."}
                    </Text>
                  </Text>
                </View>
              ))}
            </ScrollView>
          </TabsContent>
        </Tabs>
      </View>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="w-11/12 border border-muted">
          <DialogHeader className="flex-row items-center gap-x-1.5">
            <Button
              className="p-0"
              icon={<Ionicons name="close-outline" size={18} color="#71717a" />}
              variant={"outline"}
              onPress={() => setIsOpen(false)}
            />
            <DialogTitle>تهذيب الكمال</DialogTitle>
          </DialogHeader>
          <ScrollView className="h-3/4">
            <Text>
              {narrator.tahzeebelkamal?.trim().replace(/\n{2,}/g, "\n")}
            </Text>
          </ScrollView>
        </DialogContent>
      </Dialog>
    </SafeArea>
  );
}
