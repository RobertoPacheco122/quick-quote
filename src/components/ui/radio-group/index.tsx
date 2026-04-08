import React from "react";
import { View, Pressable } from "react-native";
import { Typography } from "../typography";
import { APPLICATION_COLORS } from "@/assets/colors";

interface IndividualRadioProps {
  selected: boolean;
  onChange: () => void;
}

export const IndividualRadio = ({
  selected,
  onChange,
}: IndividualRadioProps) => {
  return (
    <Pressable onPress={() => onChange?.()}>
      <View
        style={{
          width: 20,
          height: 20,
          borderRadius: 999,
          borderWidth: 2,
          borderColor: selected
            ? APPLICATION_COLORS.purpleBase
            : APPLICATION_COLORS.gray400,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {selected && (
          <View
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: APPLICATION_COLORS.purpleBase,
            }}
          />
        )}
      </View>
    </Pressable>
  );
};

interface RadioProps {
  selected: boolean;
}

const Radio = ({ selected }: RadioProps) => {
  return (
    <View
      style={{
        width: 20,
        height: 20,
        borderRadius: 999,
        borderWidth: 2,
        borderColor: selected
          ? APPLICATION_COLORS.purpleBase
          : APPLICATION_COLORS.gray400,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {selected && (
        <View
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: APPLICATION_COLORS.purpleBase,
          }}
        />
      )}
    </View>
  );
};

interface RadioGroupProps {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

export const RadioGroup = ({ options, value, onChange }: RadioGroupProps) => {
  return (
    <View style={{ gap: 12 }}>
      {options.map((option) => (
        <Pressable
          key={option.value}
          onPress={() => onChange(option.value)}
          style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
        >
          <Radio selected={value === option.value} />
          <Typography size="sm">{option.label}</Typography>
        </Pressable>
      ))}
    </View>
  );
};
