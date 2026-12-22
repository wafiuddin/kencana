import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming/create'
addons.setConfig({
  layoutCustomisations: {
    showPanel({ storyId }, defaultValue) {
      if (
        storyId?.startsWith('overview-') ||
        storyId?.startsWith('design-system-foundations-') ||
        storyId?.endsWith('--gallery') ||
        storyId?.endsWith('--variant-matrix')
      )
        return false
      return defaultValue
    },
  },
  theme: create({
    base: 'light',
    brandTitle: 'Kencana',
    brandImage: './brand/wordmark.svg',
    brandUrl: './',
    brandTarget: '_self',
    appBg: '#fbf8f0',
    appContentBg: '#ffffff',
    appBorderColor: '#e1dac9',
    appBorderRadius: 10,
    textColor: '#172f2c',
    colorPrimary: '#075449',
    colorSecondary: '#075449',
    fontBase: 'system-ui, sans-serif',
  }),
})
