const { hairlineWidth } = require('nativewind/theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        ds: {
          primary: 'var(--ds-primary)',
          primaryHover: 'var(--ds-primary-hover)',
          primarySoft: 'var(--ds-primary-soft)',
          accent: 'var(--ds-accent)',
          accentMuted: 'var(--ds-accent-muted)',
          bgMain: 'var(--ds-bg-main)',
          bgCard: 'var(--ds-bg-card)',
          bgSurface: 'var(--ds-bg-surface)',
          textPrimary: 'var(--ds-text-primary)',
          textSecondary: 'var(--ds-text-secondary)',
          textThird: 'var(--ds-text-third)',
          textDisabled: 'var(--ds-text-disabled)',
          accentPurple: 'var(--ds-accent-purple)',
          stateSuccess: 'var(--ds-state-success)',
          stateError: 'var(--ds-state-error)',
          border: 'var(--ds-border)',
          divider: 'var(--ds-divider)',
          statusSuccess: 'var(--ds-status-success)',
          statusSuccessSoft: 'var(--ds-status-success-soft)',
          statusWarning: 'var(--ds-status-warning)',
          statusWarningSoft: 'var(--ds-status-warning-soft)',
          statusError: 'var(--ds-status-error)',
          statusErrorSoft: 'var(--ds-status-error-soft)',
          statusInfo: 'var(--ds-status-info)',
          statusInfoSoft: 'var(--ds-status-info-soft)',
          statusInsured: 'var(--ds-status-insured)',
          statusInsuredSoft: 'var(--ds-status-insured-soft)',
        },
      },
      borderWidth: {
        hairline: hairlineWidth(),
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
