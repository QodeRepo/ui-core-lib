# UI Corelib design-system review

UI Corelib owns the public React components, presets, tokens, and shared layout
defaults used by consuming apps. Use the README for package usage and inspect
the affected callers and Storybook examples when changing a public contract.

- **Tokens and presets.** Define shared visual roles in the library. Check
  foreground and background together for each state, including hover, focus,
  disabled, error, and selected states. Test preset inheritance in portals.
- **Layout.** Use the existing 8 px spacing base and 4 px rhythm for shared
  padding and gaps. Use the named type, radius, and stroke scales. Preserve
  fluid widths, text wrapping, and browser zoom. Keep table overflow within
  its container and check long content at narrow widths.
- **Components.** Reuse the owning primitive and its variants for repeated
  behavior. Preserve labels, keyboard interaction, focus, and existing public
  props. Document the migration and release impact of intentional breaks.
- **Packaging.** Verify public imports, declarations, and CSS from a packed
  install. Keep defaults compatible for consumers outside an opt-in preset.

Report a finding against the changed line with the applicable rule, evidence,
user or consumer impact, and the smallest fix. Prioritize introduced or worsened
issues. Use executed checks for browser geometry and build claims.
