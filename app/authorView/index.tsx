import { Breadcrumbs, useBreadcrumb } from "@/components/breadcrumbs";
import BookCardView from "@/components/bookCardView";
import { SafeArea } from "@/components/ui/safe-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";
import listBooks, { bookType } from "@/lib/listBooks";
import { cn } from "@/lib/utils";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";

export default function Index() {
  const { author_id } = useLocalSearchParams<{ author_id: string }>();
  const [books, setBooks] = useState<bookType[]>([]);
  const [authorName, setAuthorName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useBreadcrumb(authorName || `المؤلف #${author_id}`);

  useEffect(() => {
    setLoading(true);
    setError(false);
    listBooks()
      .then((data) => {
        const id = +(author_id || 0);
        const filtered = data.books.filter((book) => book.author_id === id);
        setBooks(filtered);
        if (filtered.length > 0) {
          setAuthorName(filtered[0].author);
        }
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [author_id]);

  return (
    <SafeArea
      className={cn("bg-background", "h-full w-full", "flex", "p-3")}
    >
      <Breadcrumbs />
      <View className="mb-4">
        {error ? (
          <Text variant={"muted"}>تعذر تحميل كتب المؤلف</Text>
        ) : loading ? (
          <>
            <Skeleton className="w-1/2 h-7" />
            <Skeleton className="w-16 h-4 mt-1" />
          </>
        ) : (
          <>
            <Text variant={"h3"}>{authorName || `المؤلف #${author_id}`}</Text>
            <Text variant={"muted"}>{books.length} كتاب</Text>
          </>
        )}
      </View>
      {error ? null : loading ? (
        <View className="flex-row flex-wrap">
          {[1, 2, 3].map((i) => (
            <View key={i} className="m-2">
              <View className="w-48 pt-4 pb-2 rounded-xl bg-card border border-border">
                <View className="items-center px-4 py-3">
                  <Skeleton className="w-[125px] h-[180px]" />
                </View>
                <View className="px-4 pb-4">
                  <Skeleton className="w-full h-px" />
                  <Skeleton className="w-3/4 h-5 mx-auto mt-2" />
                  <Skeleton className="w-1/2 h-4 mx-auto mt-1" />
                </View>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <ScrollView>
          <View className="flex-row flex-wrap">
            {books.map((book) => (
              <BookCardView
                key={book.id}
                id={String(book.id)}
                title={book.title}
                author={book.author}
                authorId={book.author_id}
                coverImage=""
              />
            ))}
          </View>
        </ScrollView>
      )}
    </SafeArea>
  );
}
