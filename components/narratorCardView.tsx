import getNarrator from "@/lib/getNarrator";
import narratorColor from "@/lib/narratorColor";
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
import { Skeleton } from "./ui/skeleton";
import { Text } from "./ui/text";

export interface NarratorType {
  id: number;
  name: string;
  gender: string;
  konia: string;
  shohra: string;
  nassab: string;
  description: string;
  lakab: string;
  job: string;
  mazhab: string;
  rotba: string;
  tabaka: string;
  higrideathyear: number;
  higribirthyear: number;
  age: number;
  liveat: string;
  deadat: string;
  relatives: string;
  mawaly: string;
  tahzeebelkamal: string;
  teachers: number[];
  students: number[];
  jarhandadala: { num: number; name: string; opinion: string }[];
}

export default function NarratorCardView({
  id,
  onLayout,
  onPress,
}: {
  id: number;
  onLayout?: (id: number, event: LayoutChangeEvent) => void;
  onPress?: (id: number) => void;
}) {
  const router = useRouter();
  const [narrator, setNarrator] = useState<NarratorType>();
  const [status, setStatus] = useState<"loading" | "result" | "error">(
    "loading",
  );

  const handleCardPress = () => {
    if (onPress) {
      onPress(id);
    } else {
      router.push(`/narratorView?id=${id}`);
    }
  };

  useEffect(() => {
    getNarrator(id)
      .then((data) => {
        if (data) {
          setNarrator(data);
          setStatus("result");
        } else {
          setStatus("error");
        }
      })
      .catch(() => {
        setStatus("error");
      });
  }, [id]);

  if (status === "loading") {
    return (
      <Pressable disabled onPress={handleCardPress} onLayout={(ev) => onLayout?.(id, ev)}>
        <Card>
          <CardHeader className="space-y-1">
            <Skeleton className="w-2/3 h-6" />
            <Skeleton className="w-1/2 h-4" />
          </CardHeader>
          <CardContent>
            <Skeleton className="w-full h-4" />
          </CardContent>
          <CardFooter>
            <Skeleton className="w-16 h-6 rounded-full" />
          </CardFooter>
        </Card>
      </Pressable>
    );
  }

  if (status === "error" || !narrator) {
    return (
      <Pressable disabled onPress={handleCardPress} onLayout={(ev) => onLayout?.(id, ev)}>
        <Card>
          <CardContent className="py-6">
            <Text variant={"muted"} className="text-center">
              تعذر تحميل الراوي #{id}
            </Text>
          </CardContent>
        </Card>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={handleCardPress} onLayout={(ev) => onLayout?.(id, ev)}>
      <Card>
        <CardHeader className="space-y-1">
          <CardTitle className="text-xl underline">{narrator.name}</CardTitle>
          <CardDescription>
            {narrator.konia} {narrator.nassab}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Text>
            {narrator.shohra}
            {narrator.higrideathyear ? (
              <Text variant={"muted"}>
                {" "}
                / توفي عام {narrator.higrideathyear} هـ.
              </Text>
            ) : (
              <></>
            )}
          </Text>
        </CardContent>
        <CardFooter>
          <Button
            textClassName="text-sm"
            textColor={narratorColor(narrator.rotba) ?? undefined}
            variant={"secondary"}
          >
            {narrator.rotba}
          </Button>
        </CardFooter>
      </Card>
    </Pressable>
  );
}
