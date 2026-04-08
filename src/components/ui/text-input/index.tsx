import React from "react";
import {
  TextInput as NativeTextInput,
  TextInputProps as NativeTextInputProps,
} from "react-native";

import { APPLICATION_COLORS } from "@/assets/colors";

interface TextInputProps extends NativeTextInputProps {}

export const TextInput = ({ style, ...props }: TextInputProps) => {
  return (
    <NativeTextInput
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: APPLICATION_COLORS.gray100,
        borderWidth: 1,
        borderColor: APPLICATION_COLORS.gray300,
        borderRadius: 30,
        paddingHorizontal: 16,
        height: 48,
        ...style,
      }}
      placeholderTextColor={APPLICATION_COLORS.gray500}
      {...props}
    />
  );
};
