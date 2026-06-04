import listBooks, { listType } from "@/lib/listBooks";
import { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import { Skeleton } from "./ui/skeleton";
import { Text } from "./ui/text";
import CategoryView from "./categoryView";

export default function CategoriesView() {
  const [data, setData] = useState<listType>({
    categories: [],
    books: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    listBooks()
      .then(setData)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <ScrollView>
        {[1, 2, 3].map((i) => (
          <View key={i} className="mb-6">
            <View className="flex-row justify-between items-center mb-2">
              <Skeleton className="w-24 h-6" />
              <Skeleton className="w-12 h-4" />
            </View>
            <View className="flex-row gap-3">
              {[1, 2, 3].map((j) => (
                <View key={j} className="w-48">
                  <Skeleton className="w-[125px] h-[180px]" />
                  <Skeleton className="w-3/4 h-5 mt-2" />
                  <Skeleton className="w-1/2 h-4 mt-1" />
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center py-10">
        <Text variant={"muted"}>تعذر تحميل التصنيفات</Text>
      </View>
    );
  }

  return (
    <ScrollView>
      {data.categories.map((category) => (
        <CategoryView
          key={category.id}
          id={category.id}
          name={category.name}
          books={data.books.filter((book) => book.category_id === category.id)}
        />
      ))}
    </ScrollView>
  );
}
