import { Breadcrumbs, useBreadcrumb } from "@/components/breadcrumbs";
import { AtharCardView } from "@/components/atharCardView";
import BookCardView from "@/components/bookCardView";
import NarratorCardView, { NarratorType } from "@/components/narratorCardView";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SafeArea } from "@/components/ui/safe-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Text } from "@/components/ui/text";
import searchBooks from "@/lib/booksSearch";
import { narrationType } from "@/lib/fake";
import listBooks, { bookType, listType } from "@/lib/listBooks";
import searchNarrations from "@/lib/narrationSearch";
import searchNarrators from "@/lib/narratorsSearch";
import { cn } from "@/lib/utils";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Pressable,
  ScrollView,
  TextInput as RNTextInput,
  View,
} from "react-native";

type searchTypes = "athar" | "narrators" | "books";

export interface SearchContentProps {
  initialQuery?: string;
  initialNarratorId?: string;
  initialSearchType?: string;
}

export function SearchContent({
  initialQuery = "",
  initialNarratorId,
  initialSearchType,
}: SearchContentProps) {
  useBreadcrumb("بحث");
  const [searchContent, setSearchContent] = useState(initialQuery);
  const [searchType, setSearchType] = useState<searchTypes>(
    (initialSearchType as searchTypes) || "athar",
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [status, setStatus] = useState<
    "loading" | "not_found" | "result" | "empty" | "error"
  >(
    (initialQuery?.trim()?.length || 0) > 0 ||
      (initialNarratorId?.length || 0) > 0
      ? "loading"
      : "empty",
  );

  const [atharResults, setAtharResults] = useState<narrationType[]>([]);
  const [booksResults, setBooksResults] = useState<bookType[]>([]);
  const [narratorsResults, setNarratorsResults] = useState<NarratorType[]>([]);

  const [showFilters, setShowFilters] = useState(false);
  const [atharFilterBookId, setAtharFilterBookId] = useState<number>();
  const [booksFilterCategoryId, setBooksFilterCategoryId] = useState<number>();
  const [booksData, setBooksData] = useState<listType>();

  const [bookSearchText, setBookSearchText] = useState("");
  const [booksLoading, setBooksLoading] = useState(true);

  const InputRef = useRef<RNTextInput | null>(null);

  const handleSearchEdit = (text: string) => {
    setSearchContent(text);
  };

  const handleSearch = () => {
    if (status === "loading") return;
    setStatus("loading");
  };

  const handleSearchTypeChange = (type: searchTypes) => {
    if (searchType === type) return;
    setSearchType(type);
    setAtharFilterBookId(undefined);
    setBooksFilterCategoryId(undefined);
    setBookSearchText("");
    handleSearch();
  };

  const handleErrorMessage = (error: Error) => {
    setErrorMessage(error.message);
    setStatus("error");
  };

  useEffect(() => {
    listBooks()
      .then(setBooksData)
      .finally(() => setBooksLoading(false));
  }, []);

  useEffect(() => {
    let cancelled = false;

    if (status === "loading") {
      if (searchType === "athar") {
        searchNarrations(
          searchContent || "",
          initialNarratorId,
          atharFilterBookId,
        )
          .then((response) => {
            if (cancelled) return;
            setErrorMessage("");
            setBooksResults([]);
            setNarratorsResults([]);
            setAtharResults(response);
            if (!response || response.length === 0) {
              setStatus("not_found");
            } else {
              setStatus("result");
            }
          })
          .catch((err) => {
            if (cancelled) return;
            handleErrorMessage(err);
          });
      } else if (searchType === "books") {
        searchBooks(searchContent || "", booksFilterCategoryId)
          .then((response) => {
            if (cancelled) return;
            setErrorMessage("");
            setBooksResults(response);
            setNarratorsResults([]);
            setAtharResults([]);
            if (!response || response.length === 0) {
              setStatus("not_found");
            } else {
              setStatus("result");
            }
          })
          .catch((err) => {
            if (cancelled) return;
            handleErrorMessage(err);
          });
      } else {
        searchNarrators(searchContent || "")
          .then((response) => {
            if (cancelled) return;
            setErrorMessage("");
            setBooksResults([]);
            setAtharResults([]);
            setNarratorsResults(response);
            if (!response || response.length === 0) {
              setStatus("not_found");
            } else {
              setStatus("result");
            }
          })
          .catch((err) => {
            if (cancelled) return;
            handleErrorMessage(err);
          });
      }
    }

    return () => {
      cancelled = true;
    };
  }, [
    status,
    searchContent,
    initialNarratorId,
    atharFilterBookId,
    booksFilterCategoryId,
    searchType,
  ]);

  const filteredBooks = useMemo(
    () =>
      (booksData?.books || []).filter((book) =>
        book.title.includes(bookSearchText),
      ),
    [booksData, bookSearchText],
  );

  return (
    <SafeArea className={cn("bg-background", "h-full w-full", "flex-1", "p-3")}>
      <Breadcrumbs />
      <Input
        ref={InputRef}
        trailingIcon={
          <View className="flex-row items-center gap-1">
            <Pressable onPress={() => setShowFilters((v) => !v)}>
              <Ionicons
                name="options-outline"
                size={18}
                color={showFilters ? "#3b82f6" : "#71717a"}
              />
            </Pressable>
            {searchContent && (
              <Pressable
                onPress={() => {
                  handleSearchEdit("");
                  setStatus("empty");
                }}
              >
                <Ionicons
                  name="close-circle-outline"
                  size={18}
                  color="#71717a"
                />
              </Pressable>
            )}
          </View>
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
      {showFilters && (
        <View className="mt-3 border border-input rounded-md p-3">
          {booksLoading ? (
            <View className="py-4 items-center">
              <Text variant={"muted"}>جاري تحميل قائمة الكتب...</Text>
            </View>
          ) : searchType === "athar" ? (
            <View>
              <Text variant={"muted"} className="mb-2">
                تصفية حسب الكتاب
              </Text>
              <View className="mb-2 border border-input rounded-md px-3 py-1.5 flex-row items-center">
                <Ionicons name="search-outline" size={16} color="#71717a" />
                <RNTextInput
                  className="flex-1 text-foreground text-sm mr-2"
                  placeholder="ابحث عن كتاب..."
                  placeholderTextColor="#71717a"
                  value={bookSearchText}
                  onChangeText={setBookSearchText}
                />
                {bookSearchText ? (
                  <Pressable onPress={() => setBookSearchText("")}>
                    <Ionicons
                      name="close-circle-outline"
                      size={16}
                      color="#71717a"
                    />
                  </Pressable>
                ) : null}
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View className="flex-row gap-2">
                  <Pressable
                    className={cn(
                      "px-3 py-1.5 rounded-full border",
                      !atharFilterBookId
                        ? "border-primary bg-primary/10"
                        : "border-input",
                    )}
                    onPress={() => setAtharFilterBookId(undefined)}
                  >
                    <Text
                      className={cn(
                        "text-sm",
                        !atharFilterBookId
                          ? "text-primary font-medium"
                          : "text-muted-foreground",
                      )}
                    >
                      الكل
                    </Text>
                  </Pressable>
                  {filteredBooks.map((book) => (
                    <Pressable
                      key={book.id}
                      className={cn(
                        "px-3 py-1.5 rounded-full border",
                        atharFilterBookId === book.id
                          ? "border-primary bg-primary/10"
                          : "border-input",
                      )}
                      onPress={() => setAtharFilterBookId(book.id)}
                    >
                      <Text
                        className={cn(
                          "text-sm",
                          atharFilterBookId === book.id
                            ? "text-primary font-medium"
                            : "text-muted-foreground",
                        )}
                      >
                        {book.title}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </ScrollView>
            </View>
          ) : null}
          {searchType === "books" && (
            <View>
              <Text variant={"muted"} className="mb-2">
                تصفية حسب التصنيف
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View className="flex-row gap-2">
                  <Pressable
                    className={cn(
                      "px-3 py-1.5 rounded-full border",
                      !booksFilterCategoryId
                        ? "border-primary bg-primary/10"
                        : "border-input",
                    )}
                    onPress={() => setBooksFilterCategoryId(undefined)}
                  >
                    <Text
                      className={cn(
                        "text-sm",
                        !booksFilterCategoryId
                          ? "text-primary font-medium"
                          : "text-muted-foreground",
                      )}
                    >
                      الكل
                    </Text>
                  </Pressable>
                  {booksData?.categories.map((cat) => (
                    <Pressable
                      key={cat.id}
                      className={cn(
                        "px-3 py-1.5 rounded-full border",
                        booksFilterCategoryId === cat.id
                          ? "border-primary bg-primary/10"
                          : "border-input",
                      )}
                      onPress={() => setBooksFilterCategoryId(cat.id)}
                    >
                      <Text
                        className={cn(
                          "text-sm",
                          booksFilterCategoryId === cat.id
                            ? "text-primary font-medium"
                            : "text-muted-foreground",
                        )}
                      >
                        {cat.name}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </ScrollView>
            </View>
          )}
          {searchType === "narrators" && (
            <View>
              <Text variant={"muted"}>اختر راوٍ من النتائج لرؤية آثاره</Text>
            </View>
          )}
        </View>
      )}
      <Tabs
        key={searchType}
        defaultValue={searchType}
        onTabChange={(value) => handleSearchTypeChange(value as searchTypes)}
        variant="line"
        className="flex-1"
      >
        <TabsList>
          <TabsTrigger
            value="athar"
            disabled={status === "loading" && searchType !== "athar"}
          >
            آثار
          </TabsTrigger>
          <TabsTrigger
            value="books"
            disabled={status === "loading" && searchType !== "books"}
          >
            كتب
          </TabsTrigger>
          <TabsTrigger
            value="narrators"
            disabled={status === "loading" && searchType !== "narrators"}
          >
            رجال
          </TabsTrigger>
        </TabsList>
        <TabsContent value="athar" className="flex-1">
          {status === "loading" && searchType === "athar" ? (
            <View className="flex-1 justify-center items-center">
              <Text variant={"h3"}>جاري البحث...</Text>
            </View>
          ) : status === "result" ? (
            <ScrollView className="flex-1">
              {atharResults.length > 0 && (
                <View className="gap-3">
                  {atharResults.map((result) => (
                    <AtharCardView
                      key={`${result.bookId}_${result.id}`}
                      {...result}
                    />
                  ))}
                </View>
              )}
            </ScrollView>
          ) : null}
        </TabsContent>
        <TabsContent value="books" className="flex-1">
          {status === "loading" && searchType === "books" ? (
            <View className="flex-1 justify-center items-center">
              <Text variant={"h3"}>جاري البحث...</Text>
            </View>
          ) : status === "result" ? (
            <ScrollView className="flex-1">
              <View className="flex-row flex-wrap gap-3">
                {booksResults.map((result) => (
                  <BookCardView
                    key={result.id}
                    id={String(result.id)}
                    title={result.title}
                    authorId={result.author_id}
                    author={result.author}
                    coverImage=""
                  />
                ))}
              </View>
            </ScrollView>
          ) : null}
        </TabsContent>
        <TabsContent value="narrators" className="flex-1">
          {status === "loading" && searchType === "narrators" ? (
            <View className="flex-1 justify-center items-center">
              <Text variant={"h3"}>جاري البحث...</Text>
            </View>
          ) : status === "result" ? (
            <ScrollView className="flex-1">
              <View className="gap-3">
                {narratorsResults.map((narrator) => (
                  <NarratorCardView
                    key={narrator.id}
                    id={narrator.id}
                    onLayout={() => {}}
                  />
                ))}
              </View>
            </ScrollView>
          ) : null}
        </TabsContent>
      </Tabs>
      {status === "empty" && (
        <View className="h-1/3 self-center justify-center my-auto">
          <Text variant={"h3"}> عن ماذا تريد أن تبحث؟</Text>
        </View>
      )}
      {status === "error" && (
        <View className="h-1/3 self-center justify-center my-auto">
          <Text variant={"h3"}>حصل خطأ في البحث:</Text>
          <Text>{errorMessage}</Text>
        </View>
      )}
      {status === "not_found" && (
        <View className="h-1/3 self-center justify-center my-auto">
          <Text variant={"h3"}>لم أجد أي نتائج بحث، ابحث في:</Text>
          <View className="flex-row justify-center gap-2 mt-4">
            {searchType !== "athar" && (
              <Button
                variant={"outline"}
                onPress={() => handleSearchTypeChange("athar")}
              >
                الآثار
              </Button>
            )}
            {searchType !== "books" && (
              <Button
                variant={"outline"}
                onPress={() => handleSearchTypeChange("books")}
              >
                الكتب
              </Button>
            )}
            {searchType !== "narrators" && (
              <Button
                variant={"outline"}
                onPress={() => handleSearchTypeChange("narrators")}
              >
                الرجال
              </Button>
            )}
          </View>
        </View>
      )}
    </SafeArea>
  );
}
