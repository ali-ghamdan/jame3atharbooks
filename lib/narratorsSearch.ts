import { narrators } from "./fake";

export default async function searchNarrators(query: string) {
  return narrators.filter((narrator) => narrator.name.includes(query));
}
