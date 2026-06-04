import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Animated, LayoutChangeEvent, Pressable, View } from "react-native";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "./ui/card";
import { Image } from "./ui/image";
import { Separator } from "./ui/separator";
import { Text } from "./ui/text";

export interface BookCardViewProps {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  authorId: number;
  onLayout?: (id: string, event: LayoutChangeEvent) => void;
}

export default function BookCardView({
  title,
  author,
  coverImage,
  authorId,
  id,
  onLayout,
}: BookCardViewProps) {
  const router = useRouter();
  // TODO: make real downloads.
  const [downloadState, setDownloadState] = useState<
    "not_downloaded" | "downloading" | "downloaded"
  >("not_downloaded");
  const animatedWidth = useRef(new Animated.Value(0)).current;

  const handleDownloadProgressChange = (progress: number) => {
    if (progress >= 100) {
      setTimeout(() => {
        setDownloadState("downloaded");
      }, 500);
    }
    Animated.timing(animatedWidth, {
      useNativeDriver: false,
      duration: 500,
      toValue: progress,
    }).start();
  };

  const handleCardPress = () => {
    if (downloadState === "not_downloaded") {
      setDownloadState("downloading");
      // TODO: download book.

      setTimeout(() => {
        handleDownloadProgressChange(50);
      }, 500);
      setTimeout(() => {
        handleDownloadProgressChange(100);
      }, 2000);
    } else if (downloadState === "downloaded") {
      router.push(`/bookView?book_id=${id}`);
    }
  };

  const handleAuthorPress = () => {
    router.push(`/authorView?author_id=${authorId}`);
  };

  const widthInterpolated = animatedWidth.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  return (
    <View
      className="m-2"
      onLayout={(ev) => onLayout?.(id, ev)}
    >
      <Card className="w-48 pt-4 pb-2">
        <Pressable onPress={handleCardPress}>
          <CardHeader className="items-center relative">
            {coverImage ? (
              <Image
                blurRadius={downloadState !== "downloaded" ? 2 : 0}
                src={coverImage}
                width={125}
                height={180}
              />
            ) : (
              <View className="w-[125px] h-[180px] items-center justify-center bg-muted rounded-md">
                <Ionicons name="book-outline" size={48} color="#9ca3af" />
              </View>
            )}
            {downloadState !== "downloaded" && (
              <Button
                className="absolute top-1/2 right-1/2 -translate-x-1/2 -translate-y-1/2"
                onPress={handleCardPress}
                loading={downloadState === "downloading"}
              >
                {downloadState === "downloading"
                  ? "جار التحميل"
                  : "تحميل الكتاب"}
              </Button>
            )}
          </CardHeader>
        </Pressable>
        <CardContent>
          <Separator />
          <Text className="text-center" variant={"lead"}>
            {title}
          </Text>
          <Pressable onPress={handleAuthorPress}>
            <CardDescription className="text-center underline">
              {author}
            </CardDescription>
          </Pressable>
        </CardContent>
        {downloadState === "downloading" && (
          <View className="flex-row">
            <Animated.View
              className="h-1 bg-primary"
              style={{ width: widthInterpolated }}
            />
          </View>
        )}
      </Card>
    </View>
  );
}
