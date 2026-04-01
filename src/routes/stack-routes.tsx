import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { Home } from "@/screens/home";
import { Quote } from "@/screens/quote";

const Stack = createNativeStackNavigator();

export const StackRoutes = () => {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Quote" component={Quote} />
    </Stack.Navigator>
  );
};
