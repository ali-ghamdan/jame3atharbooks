import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { useRouter } from "expo-router";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Pressable, ScrollView, View } from "react-native";

export function BreadcrumbList({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof View>) {
  return (
    <View
      className={cn("flex-row flex-wrap items-center gap-1", className)}
      {...props}
    />
  );
}

export function BreadcrumbItem({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof View>) {
  return (
    <View className={cn("flex-row items-center gap-1", className)} {...props} />
  );
}

export function BreadcrumbLink({
  onPress,
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof Pressable> & {
  children?: React.ReactNode;
}) {
  return (
    <Pressable onPress={onPress} className={cn("", className)} {...props}>
      <Text variant={"muted"}>{children}</Text>
    </Pressable>
  );
}

export function BreadcrumbPage({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof Text>) {
  return (
    <Text
      className={cn("text-foreground", className)}
      variant={"small"}
      {...props}
    />
  );
}

export function BreadcrumbSeparator({ className }: { className?: string }) {
  return (
    <Text className={cn("text-muted-foreground", className)} variant={"muted"}>
      →
    </Text>
  );
}

type BreadcrumbEntry = {
  id: string;
  label: string;
};

type BreadcrumbCtxType = {
  entries: BreadcrumbEntry[];
  pushEntry: (label: string) => string;
  popEntry: (id: string) => void;
  updateEntry: (id: string, label: string) => void;
};

const BreadcrumbCtx = createContext<BreadcrumbCtxType>({
  entries: [],
  pushEntry: () => "",
  popEntry: () => {},
  updateEntry: () => {},
});

export function BreadcrumbProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [entries, setEntries] = useState<BreadcrumbEntry[]>([]);
  const counterRef = useRef(0);

  const pushEntry = useCallback((label: string) => {
    const id = String(++counterRef.current);
    setEntries((prev) => [...prev, { id, label }]);
    return id;
  }, []);

  const popEntry = useCallback((id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const updateEntry = useCallback((id: string, label: string) => {
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, label } : e)));
  }, []);

  return (
    <BreadcrumbCtx.Provider
      value={{ entries, pushEntry, popEntry, updateEntry }}
    >
      {children}
    </BreadcrumbCtx.Provider>
  );
}

export function useBreadcrumb(label: string) {
  const { pushEntry, popEntry, updateEntry } = useContext(BreadcrumbCtx);
  const idRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    idRef.current = pushEntry(label);
    return () => {
      if (idRef.current) popEntry(idRef.current);
    };
  }, []);

  useEffect(() => {
    if (idRef.current) updateEntry(idRef.current, label);
  }, [label]);
}

export function Breadcrumbs() {
  const { entries } = useContext(BreadcrumbCtx);
  const router = useRouter();

  if (entries.length === 0) return null;

  const trail = [
    {
      label: "الرئيسية",
      onPress: () => router.replace("/(tabs)"),
    },
    ...entries.map((entry, i) => ({
      label: entry.label,
      onPress:
        i < entries.length - 1
          ? () => router.dismiss(entries.length - 1 - i)
          : undefined,
    })),
  ];

  return (
    <View className="py-2">
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <BreadcrumbList>
          {trail.map((item, index) => (
            <React.Fragment key={index}>
              {index > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                {item.onPress ? (
                  <BreadcrumbLink onPress={item.onPress}>
                    {item.label}
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage>{item.label}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </ScrollView>
    </View>
  );
}
