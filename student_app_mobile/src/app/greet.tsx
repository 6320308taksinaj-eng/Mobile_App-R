import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function greet() {
    const [name, setName] = useState("");

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder='กรอกชื่อของคุณ'
                value={name}
                onChangeText={setName}
            />
            <Text style={styles.text}>
                {name ? `สวัสดีคุณ ${name}` : 'กรุณากรอกชื่อของคุณ'}
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        justifyContent: "center",
    },
    input: {
        borderWidth: 1,
        borderColor: "gray",
        padding: 10,
        margin: 10,
    },
    text: {
        textAlign: "center",
        margin: 10,
    }
})