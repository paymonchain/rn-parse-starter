import { useRouter } from "expo-router";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";
import {
    Button,
    Card,
    HelperText,
    Text,
    TextInput,
    useTheme,
} from "react-native-paper";
import { useRequestOTP, useVerifyOTP } from "../hooks/use-auth";

export default function LoginScreen() {
    const theme = useTheme();
    const router = useRouter();
    const [step, setStep] = useState<1 | 2>(1);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [otpCode, setOtpCode] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const requestOtpMutation = useRequestOTP();
    const verifyOtpMutation = useVerifyOTP();

    const handleSendOTP = () => {
        setErrorMsg("");
        if (phoneNumber.length < 11) {
            setErrorMsg("لطفاً یک شماره موبایل معتبر وارد کنید");
            return;
        }

        requestOtpMutation.mutate(phoneNumber, {
            onSuccess: () => {
                setStep(2);
            },
            onError: (err: any) => {
                setErrorMsg(err.message || "خطا در ارسال کد تایید");
            },
        });
    };

    const handleVerifyOTP = () => {
        setErrorMsg("");
        if (otpCode.length < 6) {
            setErrorMsg("کد تایید باید ۶ رقمی باشد");
            return;
        }

        verifyOtpMutation.mutate(
            { phone: phoneNumber, code: otpCode },
            {
                onSuccess: (data) => {
                    console.log("ورود موفقیت‌آمیز:", data);
                    // پس از ورود موفق، کاربر را به تب‌های اصلی هدایت می‌کنیم
                    router.replace("/(tabs)");
                },
                onError: (err: any) => {
                    setErrorMsg(err.message || "کد وارد شده صحیح نیست");
                },
            },
        );
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <Card style={styles.card}>
                    <Card.Content>
                        <Text
                            variant="titleLarge"
                            style={[
                                styles.title,
                                { color: theme.colors.primary, fontFamily: "Vazirmatn-Bold" },
                            ]}
                        >
                            {step === 1 ? "ورود / ثبت‌نام" : "تایید شماره موبایل"}
                        </Text>

                        <Text
                            variant="bodyMedium"
                            style={[styles.subtitle, { fontFamily: "Vazirmatn-Regular" }]}
                        >
                            {step === 1
                                ? "برای ورود به برنامه، شماره موبایل خود را وارد کنید"
                                : `کد ۶ رقمی ارسال شده به شماره ${phoneNumber} را وارد کنید`}
                        </Text>

                        {step === 1 ? (
                            <View>
                                <TextInput
                                    label="شماره موبایل"
                                    value={phoneNumber}
                                    onChangeText={(text) => {
                                        setPhoneNumber(text);
                                        if (errorMsg) setErrorMsg("");
                                    }}
                                    keyboardType="phone-pad"
                                    mode="outlined"
                                    maxLength={11}
                                    style={styles.input}
                                    left={<TextInput.Icon icon="phone" />}
                                />

                                <HelperText
                                    type="error"
                                    visible={!!errorMsg}
                                    style={styles.helperText}
                                >
                                    {errorMsg}
                                </HelperText>

                                <Button
                                    mode="contained"
                                    onPress={handleSendOTP}
                                    loading={requestOtpMutation.isPending}
                                    disabled={requestOtpMutation.isPending}
                                    style={styles.button}
                                    labelStyle={styles.buttonLabel}
                                >
                                    ارسال کد تایید
                                </Button>
                            </View>
                        ) : (
                            <View>
                                <TextInput
                                    label="کد تایید ۶ رقمی"
                                    value={otpCode}
                                    onChangeText={(text) => {
                                        setOtpCode(text);
                                        if (errorMsg) setErrorMsg("");
                                    }}
                                    keyboardType="number-pad"
                                    mode="outlined"
                                    maxLength={6}
                                    style={styles.input}
                                    left={<TextInput.Icon icon="lock" />}
                                />

                                <HelperText
                                    type="error"
                                    visible={!!errorMsg}
                                    style={styles.helperText}
                                >
                                    {errorMsg}
                                </HelperText>

                                <Button
                                    mode="contained"
                                    onPress={handleVerifyOTP}
                                    loading={verifyOtpMutation.isPending}
                                    disabled={verifyOtpMutation.isPending}
                                    style={styles.button}
                                    labelStyle={styles.buttonLabel}
                                >
                                    تایید و ورود
                                </Button>

                                <Button
                                    mode="text"
                                    onPress={() => {
                                        setStep(1);
                                        setErrorMsg("");
                                    }}
                                    style={styles.backButton}
                                    labelStyle={{ fontFamily: "Vazirmatn-Regular" }}
                                >
                                    تغییر شماره موبایل
                                </Button>
                            </View>
                        )}
                    </Card.Content>
                </Card>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    scrollContainer: {
        flexGrow: 1,
        justifyContent: "center",
        padding: 20,
    },
    card: {
        padding: 10,
        elevation: 4,
    },
    title: {
        textAlign: "center",
        marginBottom: 10,
    },
    subtitle: {
        textAlign: "center",
        color: "#666",
        marginBottom: 20,
    },
    input: {
        marginBottom: 5,
        textAlign: "right",
    },
    button: {
        marginTop: 10,
        paddingVertical: 4,
    },
    buttonLabel: {
        fontFamily: "Vazirmatn-Medium",
    },
    backButton: {
        marginTop: 15,
    },
    helperText: {
        textAlign: "right",
        fontFamily: "Vazirmatn-Regular",
    },
});
