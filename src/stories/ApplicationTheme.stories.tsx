import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { useTheme } from '@mui/material/styles';
import ButtonGroup from '@mui/material/ButtonGroup';
import MyThemeProvider from '../components/Theme/ThemeProvider';
import AppBar from '../components/AppBar';
import Button from '../components/Button';
import Table from '../components/Table';
import '../components/Theme/application.css';

const meta = {
  title: 'Components/Application theme',
  beforeEach() {
    const root = document.documentElement;
    const previous = root.getAttribute('data-qaiss-theme');
    root.setAttribute('data-qaiss-theme', '');
    return () => {
      if (previous === null) root.removeAttribute('data-qaiss-theme');
      else root.setAttribute('data-qaiss-theme', previous);
    };
  },
} satisfies Meta;
export default meta;

function Actions() {
  const theme = useTheme();
  return (
    <section aria-label="Actions" style={{ margin: theme.spacing(0, 'auto'), padding: theme.spacing(0.5, 2) }}>
      <Button label="Continue" variant="contained" color="primary" />
      <ButtonGroup color="error" variant="contained">
        <Button label="Delete" />
      </ButtonGroup>
      <AppBar isAuthenticated />
    </section>
  );
}

export const CustomPrimary: StoryObj<typeof meta> = {
  render: () => (
    <MyThemeProvider defaultMode="dark" applicationTheme themeOverrides={{
      button: { dark: { primary: { background: '#707070', text: '#ffffff' } } },
    }}>
      <Actions />
    </MyThemeProvider>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Continue' });
    await expect(button).toHaveStyle({ backgroundColor: 'rgb(112, 112, 112)', color: 'rgb(255, 255, 255)' });
    const logout = canvas.getByRole('button', { name: 'Logout' });
    const tokens = getComputedStyle(document.documentElement);
    const dangerStyle = {
      backgroundColor: tokens.getPropertyValue('--qr-danger').trim(),
      color: tokens.getPropertyValue('--qr-on-status').trim(),
    };
    await expect(logout).toHaveStyle(dangerStyle);
    await expect(canvas.getByRole('button', { name: 'Delete' })).toHaveStyle(dangerStyle);
    const region = canvas.getByRole('region', { name: 'Actions' });
    await expect(region.style.margin).toMatch(/ auto$/);
    await expect(region).toHaveStyle({ paddingTop: '4px', paddingRight: '16px' });
  },
};

export const TableOverrides: StoryObj<typeof meta> = {
  render: () => (
    <MyThemeProvider defaultMode="dark" applicationTheme>
      <Table
        columns={[{ key: 'status', label: 'Status' }]}
        rows={[{ id: 'example', cells: ['Pending'] }]}
        headerCellSx={{ backgroundColor: '#253247', py: '8px' }}
        bodyCellSx={{ color: '#ffaca8', px: '20px' }}
      />
    </MyThemeProvider>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('columnheader')).toHaveStyle({ backgroundColor: '#253247', paddingTop: '8px' });
    await expect(canvas.getByRole('cell')).toHaveStyle({ color: '#ffaca8', paddingLeft: '20px' });
  },
};
