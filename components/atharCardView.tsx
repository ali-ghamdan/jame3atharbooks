import { narrationType } from "@/lib/fake";
import getBook from "@/lib/getBook";
import { bookType } from "@/lib/listBooks";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { LayoutChangeEvent, Pressable, View } from "react-native";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Separator } from "./ui/separator";
import { Skeleton } from "./ui/skeleton";
import { Text } from "./ui/text";

export function AtharCardView({
  bookId,
  mainContent,
  content,
  id,
  subject,
  onLayout,
}: narrationType & { onLayout?: (event: LayoutChangeEvent) => void }) {
  const router = useRouter();
  const [book, setBook] = useState<bookType>();
  const [status, setStatus] = useState<"loading" | "not_found" | "result">(
    "loading",
  );

  const handlePress = () => {
    router.push(`/bookView?book_id=${bookId}&narration_id=${id}`);
  };

  useEffect(() => {
    let cancelled = false;
    getBook(bookId)
      .then((book) => {
        if (cancelled) return;
        if (book) {
          setBook(book);
          setStatus("result");
        } else {
          setStatus("not_found");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("not_found");
      });
    return () => { cancelled = true; };
  }, [bookId]);

  if (status === "not_found" && !book) {
    return (
      <Pressable disabled onPress={handlePress} onLayout={onLayout}>
        <Card>
          <CardContent className="py-6">
            <Text variant={"muted"} className="text-center">
              تعذر تحميل بيانات الأثر #{id}
            </Text>
          </CardContent>
        </Card>
      </Pressable>
    );
  }

  if (status === "loading") {
    return (
      <Pressable disabled onPress={handlePress} onLayout={onLayout}>
        <Card>
          <CardHeader>
            <View className="gap-3">
              <Skeleton className="w-3/4 h-8" />
              <Skeleton className="w-1/2 h-6" />
            </View>
          </CardHeader>
          <CardContent>
            <View className="gap-3">
              <Skeleton className="w-full h-4" />
              <Skeleton className="w-full h-4" />
              <Skeleton className="w-1/2 h-4" />
            </View>
          </CardContent>
          <CardFooter className="flex-col justify-items-start">
            <Separator />
            <View className="flex-row justify-between items-center mt-2">
              <Skeleton className="w-1/4 h-4" />
            </View>
          </CardFooter>
        </Card>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={handlePress} onLayout={onLayout}>
      <Card>
        <CardHeader>
          <CardTitle>{book?.title}</CardTitle>
          <CardDescription>
            {subject} - {book?.author}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Text>{mainContent}</Text>
        </CardContent>
        <CardFooter className="flex-col justify-items-start">
          <Separator />
          <View className="flex-row justify-between items-center mt-2">
            <Button
              textClassName="text-sm text-muted-foreground"
              variant={"secondary"}
            >
              {`رقم الأثر: ${id}`}
            </Button>
          </View>
        </CardFooter>
      </Card>
    </Pressable>
  );
}
