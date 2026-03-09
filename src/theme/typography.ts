export const typography = {
    // Using system fonts since we don't have custom font files yet,
    // but we can map them to techy styles
    fonts: {
        regular: 'System', // Fallback
        mono: 'Courier', // For LCD screen
    },
    sizes: {
        xs: 10,
        sm: 12,
        md: 16,
        lg: 20,
        xl: 24,
        xxl: 32,
        huge: 48,
    },
    weights: {
        normal: '400' as const,
        bold: '700' as const,
    },
};
