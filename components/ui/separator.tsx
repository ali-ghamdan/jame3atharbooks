import { cn } from "@/lib/utils";
import React from "react";
import { View } from "react-native";

export interface SeparatorProps extends React.ComponentPropsWithoutRef<
  typeof View
> {
  className?: string;
  orientation?: "horizontal" | "vertical";
}

export function Separator({
  orientation = "horizontal",
  className,
  ...props
}: SeparatorProps) {
  return (
    <View
      className={cn(
        "bg-border my-2",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className,
      )}
      {...props}
    />
  );
}
