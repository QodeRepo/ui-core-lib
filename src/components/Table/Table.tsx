import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import type { SxProps, Theme, TableCellProps } from "@mui/material";
import type { ReactNode } from "react";
import { colorTokens } from "../../tokens";
import { useThemeMode } from "../Theme/ThemeContext";

export type MyTableColumn = {
  key: string;
  label: ReactNode;
  align?: TableCellProps["align"];
  minWidth?: number | string;
};

export type MyTableRow = {
  id: string;
  cells: ReactNode[];
};

export type MyTableProps = {
  columns: MyTableColumn[];
  rows: MyTableRow[];
  loading?: boolean;
  emptyMessage?: string;
  minWidth?: number;
  stickyHeader?: boolean;
  containerSx?: SxProps<Theme>;
  tableSx?: SxProps<Theme>;
  headerCellSx?: SxProps<Theme>;
  bodyCellSx?: SxProps<Theme>;
  rowSx?: SxProps<Theme>;
  onRowClick?: (row: MyTableRow) => void;
};

const MyTable = ({
  columns,
  rows,
  loading = false,
  emptyMessage = "No data to show",
  minWidth = 900,
  stickyHeader = true,
  containerSx,
  tableSx,
  headerCellSx,
  bodyCellSx,
  rowSx,
  onRowClick,
}: MyTableProps) => {
  const { applicationTheme } = useThemeMode();
  const panel = applicationTheme ? "var(--qr-panel)" : colorTokens.background.dark.section;
  const presetCell = applicationTheme ? {
    padding: "var(--qr-cell-block) var(--qr-cell-inline)",
    borderColor: "var(--qr-border)",
    backgroundColor: "transparent",
    color: "var(--qr-text)",
    overflowWrap: "anywhere",
  } as const : undefined;
  const normalizeSx = (sx?: SxProps<Theme>) => {
    if (!sx) return [];
    return Array.isArray(sx) ? sx : [sx];
  };

  return (
    <TableContainer
      className="qr-table"
      component={Paper}
      elevation={0}
      sx={[
        {
          width: "100%",
          maxWidth: "100%",
          overflowX: "auto",
          borderRadius: 0,
          border: "none",
          backgroundColor: panel,
          ...(applicationTheme && {
            minWidth: 0,
            border: "1px solid var(--qr-border)",
            borderRadius: "var(--qr-radius)",
          }),
        },
        ...normalizeSx(containerSx),
      ]}
    >
      <Table
        stickyHeader={stickyHeader}
        aria-label="table"
        sx={[
          {
            minWidth,
            width: "100%",
            backgroundColor: panel,
          },
          ...normalizeSx(tableSx),
        ]}
      >
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell
                key={column.key}
                align={column.align}
                sx={[
                  {
                    whiteSpace: "nowrap",
                    fontWeight: 700,
                    backgroundColor: colorTokens.background.dark.section,
                    color: colorTokens.text.dark.secondary,
                    fontSize: "0.875rem",
                    ...presetCell,
                    ...(applicationTheme && {
                      backgroundColor: "var(--qr-raised)",
                      color: "var(--qr-muted)",
                      fontSize: "var(--qr-type-caption)",
                      fontWeight: 600,
                      letterSpacing: "0.045em",
                      textTransform: "uppercase",
                    }),
                    ...(column.minWidth ? { minWidth: column.minWidth } : {}),
                  },
                  ...normalizeSx(headerCellSx),
                ]}
              >
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={columns.length} align="center" sx={presetCell}>
                Loading...
              </TableCell>
            </TableRow>
          ) : rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} align="center" sx={presetCell}>
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow
                key={row.id}
                hover
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                tabIndex={onRowClick ? 0 : undefined}
                role={onRowClick ? "button" : undefined}
                onKeyDown={
                  onRowClick
                    ? (event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          onRowClick(row);
                        }
                      }
                    : undefined
                }
                sx={[
                  Boolean(applicationTheme) && { "&.MuiTableRow-hover:hover": { backgroundColor: "var(--qr-hover)" } },
                  onRowClick
                    ? {
                        cursor: "pointer",
                        "&:focus-visible": {
                          outline: `2px solid ${applicationTheme ? "var(--qr-focus)" : colorTokens.indigo[400]}`,
                          outlineOffset: "-2px",
                        },
                      }
                    : {},
                  ...normalizeSx(rowSx),
                ]}
              >
                {columns.map((column, index) => {
                  const cell = row.cells[index];

                  return (
                    <TableCell
                      key={`${row.id}-${column.key}`}
                      align={column.align}
                      sx={[
                        {
                          py: 2,
                          backgroundColor: colorTokens.background.dark.section,
                          color: colorTokens.text.dark.secondary,
                          fontSize: "1rem",
                          ...presetCell,
                          ...(column.minWidth ? { minWidth: column.minWidth } : {}),
                        },
                        ...normalizeSx(bodyCellSx),
                      ]}
                    >
                      {cell}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default MyTable;
