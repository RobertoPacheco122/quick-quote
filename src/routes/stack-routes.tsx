import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

import { Home } from "@/screens/home";
import { Quote } from "@/screens/quote";

export type StackRoutesList = {
  home: undefined;
  quote:
    | undefined
    | {
        id: string;
      };
};

export type StackRoutesProps<T extends keyof StackRoutesList> =
  NativeStackScreenProps<StackRoutesList, T>;

const Stack = createNativeStackNavigator<StackRoutesList>();

export const StackRoutes = () => {
  return (
    <Stack.Navigator
      initialRouteName="home"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="home" component={Home} />
      <Stack.Screen name="quote" component={Quote} />
    </Stack.Navigator>
  );
};
