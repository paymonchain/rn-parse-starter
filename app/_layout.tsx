import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { I18nManager } from "react-native";
import {
    MD3LightTheme,
    PaperProvider,
    configureFonts,
} from "react-native-paper";
import "react-native-reanimated";
import "@/config/parse";

SplashScreen.preventAutoHideAsync();

const fontConfig = {
    customVariant: {
        fontFamily: "Vazirmatn-Regular",
        fontWeight: "normal" as const,
        letterSpacing: 0,
    },
    labelLarge: {
        fontFamily: "Vazirmatn-Medium",
        fontWeight: "normal" as const,
    },
    bodyLarge: {
        fontFamily: "Vazirmatn-Regular",
        fontWeight: "normal" as const,
    },
    titleLarge: {
        fontFamily: "Vazirmatn-Bold",
        fontWeight: "normal" as const,
    },
};

const theme = {
    ...MD3LightTheme,
    fonts: configureFonts({ config: fontConfig }),
    colors: {
        ...MD3LightTheme.colors,
        primary: "#6200ee",
        accent: "#03dac6",
    },
};

const queryClient = new QueryClient();

export default function RootLayout() {
    const [fontsLoaded, error] = useFonts({
        "Vazirmatn-Regular": require("../assets/fonts/Vazirmatn-Regular.ttf"),
        "Vazirmatn-Medium": require("../assets/fonts/Vazirmatn-Medium.ttf"),
        "Vazirmatn-Bold": require("../assets/fonts/Vazirmatn-Bold.ttf"),
    });

    useEffect(() => {
        if (error) throw error;
    }, [error]);

    useEffect(() => {
        if (I18nManager.isRTL) {
            I18nManager.allowRTL(true);
            I18nManager.forceRTL(true);
        }
    }, []);

    useEffect(() => {
        if (fontsLoaded) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    if (!fontsLoaded) return null;

    return (
        <QueryClientProvider client={queryClient}>
            <PaperProvider theme={theme}>
                <Stack initialRouteName="login">
                    <Stack.Screen
                        name="login"
                        options={{ headerShown: false, title: "ورود" }}
                    />
                    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                </Stack>
                <StatusBar style="auto" />
            </PaperProvider>
        </QueryClientProvider>
    );
}
