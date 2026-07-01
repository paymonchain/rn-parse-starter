import Parse from 'parse/react-native';

/**
 * ارسال درخواست OTP به سرور
 * @param phoneNumber شماره موبایل کاربر
 */
export const requestOTP = async (phoneNumber: string): Promise<any> => {
    try {
        const result = await Parse.Cloud.run('requestOTP', { phoneNumber });
        return result;
    } catch (error: any) {
        // استخراج خطا به شکل تمیز
        throw new Error(error.message || 'خطا در ارسال کد تایید');
    }
};

/**
 * تایید کد OTP و ورود کاربر
 * @param phoneNumber شماره موبایل
 * @param code کد تایید ۶ رقمی
 */
export const verifyOTP = async (phoneNumber: string, code: string): Promise<any> => {
    try {
        const result = await Parse.Cloud.run('verifyOTP', { phoneNumber, code });

        // اعتبارسنجی توکن نشست و ست کردن آن در کلاینت Parse
        if (result && result.sessionToken) {
            await Parse.User.become(result.sessionToken);
        }

        return result;
    } catch (error: any) {
        throw new Error(error.message || 'کد تایید وارد شده معتبر نیست');
    }
};

/**
 * خروج کاربر از سیستم
 */
export const logoutUser = async (): Promise<void> => {
    try {
        await Parse.User.logOut();
    } catch (error: any) {
        throw new Error(error.message || 'خطا در خروج از حساب کاربری');
    }
};
