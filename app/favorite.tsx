import React from "react";
import { Button, Text, View } from "react-native";

const TestComponent = () => (
  <View>
    <Button title="hello" />
  </View>
);

const favorite = (toto: string) => (
  <View>
    <Text>STYLE</Text>
    <TestComponent />
  </View>
);

export default favorite;
