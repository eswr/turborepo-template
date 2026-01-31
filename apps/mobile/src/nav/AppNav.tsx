import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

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

const MainTabs = () => {
  return (
    <Tabs.Navigator>
      <Tabs.Screen name="Items" component={ItemsScreen} />
      <Tabs.Screen name="Realtime" component={RealtimeScreen} />
      <Tabs.Screen name="JSONB" component={JsonbScreen} />
      <Tabs.Screen name="Search" component={SearchScreen} />
      <Tabs.Screen name="Geo" component={GeoScreen} />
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
