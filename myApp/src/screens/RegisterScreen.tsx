import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { signUp } from "../api/auth";

export default function RegisterScreen({ navigation }: any) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async () => {
        try {
            const user = await signUp(username, password);
            Alert.alert("Đăng ký thành công", `Xin chào ${user.username}`);
            navigation.navigate("Login");
        } catch (err: any) {
            Alert.alert("Đăng ký thất bại", err.message);
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <Text>Đăng ký</Text>
            <TextInput
                placeholder="Tên đăng nhập"
                value={username}
                onChangeText={setUsername}
                style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
            />
            <TextInput
                placeholder="Mật khẩu"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
            />
            <Button title="Đăng ký" onPress={handleRegister} />
        </View>
    );
}
