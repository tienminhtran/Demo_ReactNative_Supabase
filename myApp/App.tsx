import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import HomeScreen from "./src/screens/HomeScreen";

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

/*
import React, { useEffect } from "react";
import { View, Text } from "react-native";
import { testSupabaseConnection } from "./src/utils/testConnection";

export default function App() {
  useEffect(() => {
    testSupabaseConnection();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Hello Supabase 🚀</Text>
    </View>
  );
}

*/


/*
vào sql chạy này để cấp quyền
grant select on users to anon;

🔹 Cách fix nhanh cho dev (cho phép mọi client đọc được dữ liệu)

Chạy SQL trong SQL Editor:

-- Cho phép SELECT từ mọi client
alter table public.users enable row level security;

create policy "Allow all read"
on public.users
for select
using (true);

-- Cho phép INSERT từ mọi client
create policy "Allow all insert"
on public.users
for insert
with check (true);
*/ 