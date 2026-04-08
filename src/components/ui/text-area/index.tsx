import React from "react";
import {
  TextInput as NativeTextInput,
  TextInputProps as NativeTextInputProps,
} from "react-native";

import { APPLICATION_COLORS } from "@/assets/colors";

interface TextAreaProps extends NativeTextInputProps {}

export const TextArea = ({ style, ...props }: TextAreaProps) => {
  return (
    <NativeTextInput
      multiline
      textAlignVertical="top"
      style={{
        backgroundColor: APPLICATION_COLORS.gray100,
        borderWidth: 1,
        borderColor: APPLICATION_COLORS.gray300,
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        minHeight: 120,
        ...style,
      }}
      placeholderTextColor={APPLICATION_COLORS.gray500}
      {...props}
    />
  );
};
