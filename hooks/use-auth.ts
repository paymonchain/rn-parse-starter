import { useMutation, useQueryClient } from '@tanstack/react-query';
import { requestOTP, verifyOTP, logoutUser } from '@/services/authService';

/**
 * هوک درخواست کد یک‌بار مصرف (OTP)
 */
export const useRequestOTP = () => {
    return useMutation({
        mutationFn: (phoneNumber: string) => requestOTP(phoneNumber),
        onError: (error: Error) => {
            console.error('Request OTP Error:', error.message);
        },
    });
};

// ساختار داده ورودی برای تایید کد
interface VerifyOTPParams {
    phone: string;
    code: string;
}

/**
 * هوک تایید کد OTP و ورود به سیستم
 */
export const useVerifyOTP = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ phone, code }: VerifyOTPParams) => verifyOTP(phone, code),
        onSuccess: (data) => {
            // بعد از لاگین موفق، کش مربوط به کاربر فعلی را پاک یا بروزرسانی می‌کنیم
            queryClient.invalidateQueries({ queryKey: ['currentUser'] });
        },
        onError: (error: Error) => {
            console.error('Verify OTP Error:', error.message);
        },
    });
};

/**
 * هوک خروج از حساب کاربری
 */
export const useLogout = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: logoutUser,
        onSuccess: () => {
            // کش را پاک می‌کنیم تا اطلاعات کاربر قبلی در برنامه نماند
            queryClient.clear();
        },
    });
};
