import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Pressable } from "react-native";
import { e2eIds } from "../e2eIds";

import { AuthScreen } from "../screens/AuthScreen";
import { ItemsScreen } from "../screens/ItemsScreen";
import { RealtimeScreen } from "../screens/RealtimeScreen";
import { JsonbScreen } from "../screens/JsonbScreen";
import { SearchScreen } from "../screens/SearchScreen";
import { GeoScreen } from "../screens/GeoScreen";

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();

export type TabsParamList = {
  Items: undefined;
  Realtime: undefined;
  JSONB: undefined;
  Search: undefined;
  Geo: undefined;
};

const Tabs = createBottomTabNavigator<TabsParamList>();

const tabButton = (testID: string) => {
  // Detox needs stable selectors for tabs. React Navigation's tabBarButton gives us a
  // button component contract, but ref typing doesn't always match Pressable's
  // typing cleanly across RN versions, so we cast.
  return (props: unknown) => (
    <Pressable
      {...(props as any)}
      testID={testID}
      style={{
        minHeight: 44, // iOS hittable minimum
        justifyContent: "center",
        alignItems: "center",
      }}
    />
  );
};

const MainTabs = () => {
  return (
    <Tabs.Navigator>
      <Tabs.Screen
        name="Items"
        component={ItemsScreen}
        options={{ tabBarButton: tabButton(e2eIds.navTabItems) }}
      />
      <Tabs.Screen
        name="Realtime"
        component={RealtimeScreen}
        options={{ tabBarButton: tabButton(e2eIds.navTabRealtime) }}
      />
      <Tabs.Screen
        name="JSONB"
        component={JsonbScreen}
        options={{ tabBarButton: tabButton(e2eIds.navTabJsonb) }}
      />
      <Tabs.Screen
        name="Search"
        component={SearchScreen}
        options={{ tabBarButton: tabButton(e2eIds.navTabSearch) }}
      />
      <Tabs.Screen
        name="Geo"
        component={GeoScreen}
        options={{ tabBarButton: tabButton(e2eIds.navTabGeo) }}
      />
    </Tabs.Navigator>
  );
};

export const AppNav: React.FC = () => {
  return (
    <NavigationContainer>
      <RootStack.Navigator>
        <RootStack.Screen name="Auth" component={AuthScreen} />
        <RootStack.Screen
          name="Main"
          component={MainTabs}
          options={{ headerShown: false }}
        />
      </RootStack.Navigator>
    </NavigationContainer>
  );
};
