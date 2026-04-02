import React from "react";
import { View, ViewProps } from "react-native";

interface ContainerProps extends ViewProps {
  children: React.ReactNode;
}

export const Container = ({ children, style, ...rest }: ContainerProps) => {
  return (
    <View style={{ padding: 20, ...style }} {...rest}>
      {children}
    </View>
  );
};
