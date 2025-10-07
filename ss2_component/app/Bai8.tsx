import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

// 1️⃣ Khai báo kiểu cho props
interface CustomButtonProps {
    title: string;
    // prop bắt buộc, là chuỗi (chữ hiển thị trên nút)

    type?: 'primary' | 'secondary' | 'danger';
    // prop tùy chọn (có ?), chỉ cho phép 3 giá trị chuỗi này

    disabled?: boolean;
    // prop tùy chọn, kiểu boolean, nếu true thì nút bị vô hiệu hóa

    onPress?: () => void;
    // prop tùy chọn, kiểu hàm không nhận tham số và không trả về gì
}


// 2️⃣ Dùng kiểu này cho component
function CustomButton({ title, type = 'primary', disabled = false, onPress }: CustomButtonProps) {
    const buttonStyles = [
        styles.button,
        type === 'primary' && styles.primary,
        type === 'secondary' && styles.secondary,
        type === 'danger' && styles.danger,
        disabled && styles.disabled,
    ];

    return (
        <Pressable
            style={buttonStyles}
            onPress={disabled ? undefined : onPress}
        >
            <Text style={styles.buttonText}>{title}</Text>
        </Pressable>
    );
}

// Màn hình hiển thị các nút
export default function ButtonShowcase() {
    return (
        <View style={styles.container}>
            <CustomButton title="Primary Button" type="primary" onPress={() => alert('Primary')} />
            <CustomButton title="Secondary Button" type="secondary" onPress={() => alert('Secondary')} />
            <CustomButton title="Danger Button" type="danger" onPress={() => alert('Danger')} />
            <CustomButton title="Disabled Button" disabled onPress={() => alert('Disabled')} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    button: {
        width: '100%',
        padding: 15,
        borderRadius: 8,
        marginBottom: 15,
        alignItems: 'center',
    },
    primary: { backgroundColor: '#3493f2ff' },
    secondary: {
        backgroundColor: '#c6f312ff',
    },

    danger: { backgroundColor: '#f44336' },
    disabled: { backgroundColor: '#bdbdbd' },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
