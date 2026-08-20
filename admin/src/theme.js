// Ant Design theme tokens for BIS Zaiqa-e-Serve
export const theme = {
    token: {
        colorPrimary: '#c93a29',
        colorInfo: '#c93a29',
        colorSuccess: '#2b8a6b',
        colorWarning: '#f5a623',
        colorError: '#e2503d',
        borderRadius: 10,
        fontFamily:
            "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif",
        colorTextBase: '#1f1f2e',
    },
    components: {
        Layout: {
            siderBg: '#161622',
            headerBg: '#ffffff',
            bodyBg: '#f4f5f7',
        },
        Menu: {
            darkItemBg: '#161622',
            darkSubMenuItemBg: '#0f0f18',
            darkItemSelectedBg: '#c93a29',
            darkItemHoverBg: 'rgba(201,58,41,0.2)',
            itemBorderRadius: 8,
            itemMarginInline: 12,
        },
        Card: {
            borderRadiusLG: 14,
        },
        Button: {
            controlHeight: 40,
            fontWeight: 500,
        },
        Table: {
            headerBg: '#faf7f6',
            headerColor: '#6b6b7b',
            rowHoverBg: '#fef7f5',
        },
    },
}
