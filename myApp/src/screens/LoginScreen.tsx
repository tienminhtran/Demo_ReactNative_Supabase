import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { signIn } from "../api/auth";

export default function LoginScreen({ navigation }: any) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {
            const user = await signIn(username, password);
            Alert.alert("Đăng nhập thành công", `Xin chào ${user.username}`);
            navigation.navigate("Home");
        } catch (err: any) {
            Alert.alert("Đăng nhập thất bại", err.message);
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <Text>Đăng nhập</Text>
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
            <Button title="Đăng nhập" onPress={handleLogin} />
            <Button title="Đăng ký" onPress={() => navigation.navigate("Register")} />
        </View>
    );
}
