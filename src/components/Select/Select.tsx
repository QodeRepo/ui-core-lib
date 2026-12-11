import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Typography,
  Box,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import type {
  SelectProps,
  FormControlProps,
  SxProps,
  Theme,
} from "@mui/material";
import { useId } from "react";
import { useThemeMode } from "../Theme/ThemeContext";
import { applicationFieldStates } from "../Theme/applicationFieldStates";

export type OptionType = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type MySelectProps = {
  label: string;
  value: string;
  options: OptionType[];
  onChange: (value: string) => void;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
  required?: boolean;
  variant?: "outlined" | "filled" | "standard";
  size?: "small" | "medium";
  multiple?: boolean;
  placeholder?: string;
  colorVariant?: "primary" | "secondary";
  labelPlacement?: "inside" | "outside";
  formControlProps?: FormControlProps;
  selectProps?: Omit<SelectProps, "value" | "onChange" | "label">;
  sx?: SxProps<Theme>;
};

const MySelect = ({
  label,
  value,
  options,
  onChange,
  disabled,
  error,
  helperText,
  fullWidth,
  required,
  variant = "outlined",
  size = "medium",
  multiple,
  placeholder,
  colorVariant,
  labelPlacement = "outside",
  formControlProps,
  selectProps,
  sx,
}: MySelectProps) => {
  const theme = useTheme();
  const { applicationTheme } = useThemeMode();
  const generatedId = useId();
  const selectId = selectProps?.id ?? generatedId;
  const labelId = `${selectId}-label`;
  const displayProps = selectProps?.SelectDisplayProps;
  const explicitName = displayProps?.["aria-label"]
    ?? selectProps?.inputProps?.["aria-label"]
    ?? selectProps?.["aria-label"];
  const hasGeneratedOutsideLabel = labelPlacement === "outside" && !selectProps?.labelId;
  const menu = selectProps?.MenuProps;
  const listSlot = menu?.slotProps?.list;
  const menuProps: SelectProps["MenuProps"] = hasGeneratedOutsideLabel && listSlot ? {
    ...menu,
    slotProps: {
      ...menu.slotProps,
      list: (ownerState) => {
        const listProps = typeof listSlot === "function" ? listSlot(ownerState) : listSlot;
        return listProps["aria-label"] ? { "aria-labelledby": undefined, ...listProps } : listProps;
      },
    },
  } : menu;
  const resolvedColorVariant = colorVariant ?? "primary";
  const selectPalette = theme.palette.input[resolvedColorVariant];

  const handleChange: NonNullable<SelectProps["onChange"]> = (event) => {
    onChange(event.target.value as string);
  };

  const selectField = (
    <FormControl
      fullWidth={fullWidth}
      disabled={disabled}
      error={error}
      required={required}
      variant={variant}
      size={size}
      sx={{
        "& .MuiInputLabel-root": {
          color: selectPalette.placeholder,
        },
        "& .MuiInputLabel-root.Mui-focused": {
          color: selectPalette.placeholder,
        },
        "& .MuiInputBase-root": {
          backgroundColor: selectPalette.background,
          color: selectPalette.text,
        },
        "& .MuiSelect-icon": {
          color: selectPalette.text,
        },
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: theme.palette.divider,
        },
        "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: theme.palette.divider,
        },
        "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
          {
            borderColor: theme.palette.divider,
          },
        "& .MuiInput-underline:before, & .MuiInput-underline:after, & .MuiInput-underline:hover:not(.Mui-disabled):before":
          {
            borderBottom: "none",
          },
        "& .MuiFilledInput-underline:before, & .MuiFilledInput-underline:after, & .MuiFilledInput-underline:hover:not(.Mui-disabled):before":
          {
            borderBottom: "none",
          },
        "& .MuiSelect-select": {
          color: value ? selectPalette.text : selectPalette.placeholder,
        },
        ...(applicationTheme && applicationFieldStates),
        ...sx,
      }}
      {...formControlProps}
    >
      {labelPlacement === "inside" && (
        <InputLabel id={labelId}>{label}</InputLabel>
      )}

      <Select
        id={selectId}
        labelId={labelId}
        value={value}
        label={labelPlacement === "inside" ? label : undefined}
        onChange={handleChange}
        multiple={multiple}
        displayEmpty={!!placeholder}
        renderValue={
          !value && placeholder
            ? () => (
                <Box component="span" sx={{ color: selectPalette.placeholder }}>
                  {placeholder}
                </Box>
              )
            : undefined
        }
        {...selectProps}
        // Keep the visible label associated with the menu and with click-to-focus.
        // A custom trigger name takes precedence over the generated label.
        MenuProps={menuProps}
        SelectDisplayProps={hasGeneratedOutsideLabel && explicitName ? { "aria-labelledby": undefined, ...displayProps } : displayProps}
      >
        {placeholder && (
          <MenuItem disabled value="">
            <em>{placeholder}</em>
          </MenuItem>
        )}

        {options.map((option) => (
          <MenuItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </MenuItem>
        ))}
      </Select>

      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );

  if (labelPlacement === "outside") {
    return (
      <Box
        sx={{ display: "flex", flexDirection: "column", gap: applicationTheme ? 0.5 : 0.75, width: fullWidth ? "100%" : undefined }}
      >
        <Typography
          id={labelId}
          component="label"
          htmlFor={selectId}
          variant="body2"
          color="text.secondary"
        >
          {label}
        </Typography>
        {selectField}
      </Box>
    );
  }

  return selectField;
};

export default MySelect;
