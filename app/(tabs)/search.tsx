import { SearchContent } from "@/components/search-content";
import { useLocalSearchParams } from "expo-router";

export default function Search() {
  const { query, narrator_id, search_type } = useLocalSearchParams<{
    query?: string;
    narrator_id?: string;
    search_type?: string;
  }>();

  return (
    <SearchContent
      initialQuery={query}
      initialNarratorId={narrator_id}
      initialSearchType={search_type}
    />
  );
}
