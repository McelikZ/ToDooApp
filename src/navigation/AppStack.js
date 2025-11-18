import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  HomePage,
  AddTodoPage,
  EditToDoPage,
  CalendarPage,
} from "../screens/index";

const Stack = createNativeStackNavigator();

const AppStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="HomePage"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="HomePage" component={HomePage} />

      <Stack.Screen name="AddToDoPage" component={AddTodoPage} />

      <Stack.Screen name="EditToDoPage" component={EditToDoPage} />

      <Stack.Screen name="CalendarPage" component={CalendarPage} />
    </Stack.Navigator>
  );
};

export default AppStack;
