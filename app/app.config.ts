export default defineAppConfig({
  ui: {
    // The only code tree is in the page code modal: fill it edge to edge instead of a fixed 450px.
    prose: { codeTree: { slots: { root: 'lg:h-full my-0 border-0 rounded-none' } } },
    colors: {
      neutral: 'neutral',
    },
    input: { defaultVariants: { variant: 'subtle' } },
    select: { defaultVariants: { variant: 'subtle' } },
    textarea: { defaultVariants: { variant: 'subtle' } },
    selectMenu: { defaultVariants: { variant: 'subtle' } },
    inputMenu: { defaultVariants: { variant: 'subtle' } },
    inputNumber: { defaultVariants: { variant: 'subtle' } },
    inputTags: { defaultVariants: { variant: 'subtle' } },
    inputDate: { defaultVariants: { variant: 'subtle' } },
    inputTime: { defaultVariants: { variant: 'subtle' } },
    pinInput: { defaultVariants: { variant: 'subtle' } },
  },
})
