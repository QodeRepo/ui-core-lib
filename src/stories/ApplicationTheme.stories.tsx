import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { useTheme } from '@mui/material/styles';
import MyThemeProvider from '../components/Theme/ThemeProvider';
import AppBar from '../components/AppBar';
import Button from '../components/Button';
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
      <AppBar isAuthenticated />
    </section>
  );
}

export const CustomPrimary: StoryObj<typeof meta> = {
  render: () => (
    <MyThemeProvider defaultMode="dark" applicationTheme themeOverrides={{
      button: { dark: { primary: { background: '#253247', text: '#fcfcfc' } } },
    }}>
      <Actions />
    </MyThemeProvider>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Continue' });
    await expect(button).toHaveStyle({ backgroundColor: 'rgb(37, 50, 71)', color: 'rgb(252, 252, 252)' });
    const logout = canvas.getByRole('button', { name: 'Logout' });
    const tokens = getComputedStyle(document.documentElement);
    await expect(logout).toHaveStyle({
      backgroundColor: tokens.getPropertyValue('--qr-danger').trim(),
      color: tokens.getPropertyValue('--qr-on-status').trim(),
    });
    const region = canvas.getByRole('region', { name: 'Actions' });
    await expect(region.style.margin).toMatch(/ auto$/);
    await expect(region).toHaveStyle({ paddingTop: '4px', paddingRight: '16px' });
  },
};
