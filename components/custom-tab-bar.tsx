import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import React from "react";
import { TabBar, TabBarItem } from "./ui/tab-bar";

export function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  return (
    <TabBar>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, { merge: true });
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        const icon =
          options.tabBarIcon &&
          options.tabBarIcon({
            focused: isFocused,
            color: isFocused
              ? (options.tabBarActiveTintColor ?? "#3b82f6")
              : (options.tabBarInactiveTintColor ?? "#71717a"),
            size: 22,
          });

        return (
          <TabBarItem
            key={route.key}
            active={isFocused}
            icon={icon}
            label={options.title || route.name}
            badge={options.tabBarBadge != null ? Number(options.tabBarBadge) : undefined}
            onPress={onPress}
            onLongPress={onLongPress}
            accessibilityState={{ selected: isFocused }}
          />
        );
      })}
    </TabBar>
  );
}
