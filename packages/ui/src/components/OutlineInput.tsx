import React from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { colors, radii, spacing } from "../tokens";
import { Typography } from "./Typography";

export type OutlineInputState = "default" | "error" | "success";

export interface OutlineInputProps {
  label?: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  state?: OutlineInputState;
  testID?: string;
  secureTextEntry?: boolean;
}

export const OutlineInput: React.FC<OutlineInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  helperText,
  state = "default",
  testID,
  secureTextEntry,
}) => {
  const helperColor =
    state === "error"
      ? colors.extended.red
      : state === "success"
        ? colors.secondary.green[500]
        : colors.text.secondary;

  return (
    <View style={styles.container}>
      {label ? (
        <Typography variant="h4" color="text.tertiary" style={styles.label}>
          {label}
        </Typography>
      ) : null}
      <TextInput
        testID={testID}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.text.tertiary}
        style={[styles.input, state === "error" && styles.inputError]}
        secureTextEntry={secureTextEntry}
      />
      {helperText ? (
        <Typography variant="h5" color={helperColor} style={styles.helper}>
          {helperText}
        </Typography>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  label: {
    fontSize: 13,
    marginBottom: spacing[1.5],
  },
  input: {
    height: 52,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: spacing[4],
    color: colors.text.primary,
    fontSize: 16,
  },
  inputError: {
    borderColor: colors.extended.red,
  },
  helper: {
    marginTop: spacing[1.5],
    fontSize: 12,
  },
});

export default OutlineInput;
