"use client"

import { createTheme, ThemeProvider } from "@mui/material/styles"
import { prefixer } from "stylis"
import rtlPlugin from "stylis-plugin-rtl"
import createCache from "@emotion/cache"
import { CacheProvider } from "@emotion/react"
import React from "react"
import { amber } from "@mui/material/colors"

// Create RTL cache
export const createRtlCache = () =>
    createCache({
        key: "mui-rtl",
        stylisPlugins: [prefixer, rtlPlugin],
    })

// Create LTR cache
export const createLtrCache = () =>
    createCache({
        key: "mui-ltr",
    })

// Themes
export const ltrTheme = createTheme({
    direction: "ltr",
    palette: {
        mode: 'light',
        primary: {
            main: amber[500],
        },
    },
    components: {
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    backgroundColor: "transparent",
                    borderRadius: 8,

                },
                input: {
                    color: "#000",
                },

            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    padding: '12px',
                }
            }
        }, MuiSelect: {
            styleOverrides: {
                icon: {
                    color: "#000",
                },
            },

        },
    }
})

export const rtlTheme = createTheme({

    direction: "rtl",
    palette: {
        mode: 'light',
        primary: {
            main: amber[500],
        },
    },
    components: {
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    backgroundColor: "transparent",
                    borderRadius: 8,

                },
                input: {
                    color: "#000",
                },

            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    padding: '12px',
                }
            }
        }, MuiSelect: {
            styleOverrides: {
                icon: {
                    color: "#000",
                },
            },

        },
    }
})

// Provider that switches based on direction
export default function DirectionProvider({
    children,
    direction,
}: {
    children: React.ReactNode
    direction: "ltr" | "rtl"
}) {
    const cache = direction === "rtl" ? createRtlCache() : createLtrCache()
    const theme = direction === "rtl" ? rtlTheme : ltrTheme

    return (
        <CacheProvider value={cache} >
            <ThemeProvider theme={theme}> {children} </ThemeProvider>
        </CacheProvider>
    )
}
