import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Bai2() {
    const [count, setCount] = useState(0);

    return (
        <>

            <View style={styles.container}>

                <Text style={styles.number}>{count}</Text>


                <View style={styles.buttonContainer}>
                    <View style={styles.button}>
                        <Button title="GIẢM" color="#FF5733" onPress={() => setCount(count - 1)} />
                    </View>
                    <View style={styles.button}>
                        <Button title="TĂNG" color="#28A745" onPress={() => setCount(count + 1)} />
                    </View>
                </View>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f4f4f4',
    },
    number: {
        fontSize: 80,
        fontWeight: 'bold',
        marginBottom: 30,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    button: {
        backgroundColor: '#e6e1e1ff',
        marginHorizontal: 10,

    },
});
