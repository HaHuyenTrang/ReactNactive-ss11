import React, { useState } from 'react';
import { View, TextInput, Pressable, Text, ScrollView, StyleSheet } from 'react-native';

export default function TodoApp() {
    const [task, setTask] = useState('');
    const [tasks, setTasks] = useState(['Làm bài tập', 'Đi chợ', 'Tập thể dục']);

    const addTask = () => {
        if (task.trim() === '') return;
        setTasks([...tasks, task]);
        setTask('');
    };

    return (
        <View style={styles.container}>
            {/* Nhập công việc */}
            <View style={styles.inputRow}>
                <TextInput
                    style={styles.input}
                    placeholder="Nhập công việc..."
                    value={task}
                    onChangeText={setTask}
                />
                <Pressable style={styles.addButton} onPress={addTask}>
                    <Text style={styles.addText}>Thêm</Text>
                </Pressable>
            </View>

            {/* Danh sách công việc */}
            <ScrollView style={styles.list}>
                {tasks.map((item, index) => (
                    <View key={index} style={styles.taskItem}>
                        <Text style={styles.taskText}>{item}</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, marginTop: 40 },
    inputRow: { flexDirection: 'row', marginBottom: 10 },
    input: {
        flex: 1, borderWidth: 1, borderColor: '#ccc',
        padding: 10, borderRadius: 5, marginRight: 5,
    },
    addButton: {
        backgroundColor: '#4caf50', padding: 10,
        justifyContent: 'center', borderRadius: 5,
    },
    addText: { color: '#fff' },
    list: { marginTop: 10 },
    taskItem: {
        backgroundColor: '#e0f7fa', padding: 10,
        marginBottom: 5, borderRadius: 5,
    },
    taskText: { color: '#333' },
});
