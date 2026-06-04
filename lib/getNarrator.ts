import { narrators } from "./fake";

export default async function getNarrator(id: number) {
  return narrators.find((narrator) => narrator.id === id);
}
