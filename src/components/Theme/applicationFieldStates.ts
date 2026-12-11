// Shared by the TextField and FormControl wrappers, including their portaled selects.
export const applicationFieldStates = {
  "& .MuiInputBase-root.Mui-focused": {
    outline: "2px solid var(--qr-focus)",
    outlineOffset: 2,
  },
  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "var(--qr-focus)",
  },
  "& .MuiInputBase-root.Mui-error": { outlineColor: "var(--qr-danger)" },
  "& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline": {
    borderColor: "var(--qr-danger)",
  },
  "& .MuiInputBase-root.Mui-disabled": { backgroundColor: "var(--qr-disabled-bg)" },
  "& .MuiInputBase-input.Mui-disabled": {
    color: "var(--qr-disabled-text)",
    WebkitTextFillColor: "var(--qr-disabled-text)",
  },
};
