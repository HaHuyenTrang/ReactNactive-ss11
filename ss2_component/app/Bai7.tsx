import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function ChatScreen() {
    const [messages, setMessages] = useState([
        { id: 1, text: 'Xin chào!', from: 'me' },
        { id: 2, text: 'Chào bạn!', from: 'other' },
    ]);
    const [inputText, setInputText] = useState('');

    const sendMessage = () => {
        if (inputText.trim() === '') return;
        setMessages([...messages, { id: Date.now(), text: inputText, from: 'me' }]);
        setInputText('');
    };

    return (
        <SafeAreaView style={styles.container}>

            <ScrollView style={styles.messages}>
                {messages.map(msg => (
                    <View
                        key={msg.id}
                        style={[
                            styles.messageBubble,
                            msg.from === 'me' ? styles.myMessage : styles.otherMessage
                        ]}
                    >
                        <Text style={styles.messageText}>{msg.text}</Text>
                    </View>
                ))}
            </ScrollView>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Nhập tin nhắn..."
                    value={inputText}
                    onChangeText={setInputText}
                />
                <Button title="Gửi" onPress={sendMessage} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f0f0f0' },
    messages: { flex: 1, padding: 10 },
    messageBubble: {
        padding: 10,
        marginVertical: 5,
        borderRadius: 10,
        maxWidth: '70%',
    },
    myMessage: {
        backgroundColor: '#2196f3',
        alignSelf: 'flex-end',
    },
    otherMessage: {
        backgroundColor: '#ffffffff',
        alignSelf: 'flex-start',
    },
    messageText: { color: '#000000ff' },
    inputContainer: {
        flexDirection: 'row',
        padding: 5,
        backgroundColor: '#fff',
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        paddingHorizontal: 8,
        marginRight: 5,
        borderRadius: 5,
    },
});
