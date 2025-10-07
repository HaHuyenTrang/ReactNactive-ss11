import React from 'react';
import { ScrollView, View, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function PhotoGrid() {
    // Tạo mảng chứa nhiều ảnh từ picsum.photos
    const images = Array.from({ length: 30 }, (_, index) =>
        `https://picsum.photos/200?random=${index}`
    );

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.grid}>
                {images.map((uri, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.item}
                        onPress={() => Alert.alert('Bạn đã bấm vào ảnh số ' + (index + 1))}
                    >
                        <Image source={{ uri }} style={styles.image} />
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 5, // padding ngoài cùng
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    item: {
        width: '32%',  // mỗi item ~1/3 màn hình (có margin)
        marginBottom: 5,
    },
    image: {
        width: '100%',
        aspectRatio: 1, // tự set chiều cao = chiều rộng
        borderRadius: 5,
    },
});
