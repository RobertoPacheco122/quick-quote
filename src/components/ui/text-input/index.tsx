import { APPLICATION_COLORS } from "@/assets/colors";
import { Search } from "lucide-react-native";
import React from "react";
import {
  TextInput as NativeTextInput,
  TextInputProps as NativeTextInputProps,
  View,
} from "react-native";

interface TextInputProps extends NativeTextInputProps {}

export const TextInput = ({ style, ...props }: TextInputProps) => {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: APPLICATION_COLORS.gray100,
        borderWidth: 1,
        borderColor: APPLICATION_COLORS.gray300,
        borderRadius: 30,
        paddingHorizontal: 16,
        height: 48,
        flex: 1,
      }}
    >
      <Search
        size={18}
        color={APPLICATION_COLORS.gray400}
        style={{ marginRight: 8 }}
      />

      <NativeTextInput
        placeholderTextColor={APPLICATION_COLORS.gray400}
        style={{
          flex: 1,
          height: "100%",
        }}
        {...props}
      />
    </View>
  );
};
