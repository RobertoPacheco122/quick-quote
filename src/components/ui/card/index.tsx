import { APPLICATION_COLORS } from "@/assets/colors";
import React from "react";
import { View, ViewProps } from "react-native";

interface CardProps extends ViewProps {
  children: React.ReactNode;
}

const Card = ({ children, style, ...rest }: CardProps) => {
  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: APPLICATION_COLORS.gray200,
        borderRadius: 10,
        ...style,
      }}
      {...rest}
    >
      {children}
    </View>
  );
};

const CardHeader = ({ children, style, ...rest }: CardProps) => {
  return (
    <View
      style={{
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: APPLICATION_COLORS.gray200,
        ...style,
      }}
      {...rest}
    >
      {children}
    </View>
  );
};

const CardContent = ({ children, style, ...rest }: CardProps) => {
  return (
    <View
      style={{
        padding: 16,
        ...style,
      }}
      {...rest}
    >
      {children}
    </View>
  );
};

const CardFooter = ({ children, style, ...rest }: CardProps) => {
  return (
    <View
      style={{
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderTopWidth: 1,
        borderTopColor: APPLICATION_COLORS.gray200,
        backgroundColor: APPLICATION_COLORS.gray100,
        ...style,
      }}
      {...rest}
    >
      {children}
    </View>
  );
};

export { Card, CardHeader, CardContent, CardFooter };
