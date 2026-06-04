import { bookType } from "@/lib/listBooks";
import { useRouter } from "expo-router";
import { FlatList, Pressable, View } from "react-native";
import BookCardView from "./bookCardView";
import { Text } from "./ui/text";

export interface CategoryCardViewProps {
  id: number;
  name: string;
  books: bookType[];
}

export default function CategoryView({
  id,
  name,
  books,
}: CategoryCardViewProps) {
  const router = useRouter();

  return (
    <View>
      <View className="flex-row justify-between items-center">
        <Text variant={"h3"}>{name}</Text>
        <Pressable
          onPress={() => router.push(`/categoryView?category_id=${id}`)}
        >
          <Text className="underline" variant={"muted"}>
            المزيد
          </Text>
        </Pressable>
      </View>
      <View className="my-2">
        <FlatList
          data={books}
          renderItem={(info) => (
            <BookCardView
              key={info.item.id}
              id={String(info.item.id)}
              author={info.item.author}
              authorId={info.item.author_id}
              title={info.item.title}
              // todo:
              coverImage={""}
            />
          )}
          horizontal
        />
      </View>
    </View>
  );
}
