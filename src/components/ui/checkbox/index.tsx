import { APPLICATION_COLORS } from "@/assets/colors";
import { Check } from "lucide-react-native";
import { Pressable } from "react-native";

interface CheckboxProps {
  value: boolean;
  onChange: (value: boolean) => void;
}

export const Checkbox = ({ value, onChange }: CheckboxProps) => {
  return (
    <Pressable
      onPress={() => onChange(!value)}
      style={{
        width: 20,
        height: 20,
        borderWidth: 2,
        borderColor: value
          ? APPLICATION_COLORS.purpleBase
          : APPLICATION_COLORS.gray400,
        borderRadius: 4,
        backgroundColor: value ? "#6A46EB" : "transparent",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {value && <Check size={16} color="white" />}
    </Pressable>
  );
};
