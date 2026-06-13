import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { login } from "./api";
import Home from "./screens/Home";

export default function App() {
  const [token, setToken] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  if (!token) {
    return (
      <View style={{ padding: 20 }}>
        <Text>📱 Phone Rental Login</Text>

        <TextInput placeholder="Username" onChangeText={setUsername} />
        <TextInput placeholder="Password" onChangeText={setPassword} />

        <Button
          title="Login"
          onPress={async () => {
            const res = await login({ username, password });
            setToken(res.data.token);
          }}
        />
      </View>
    );
  }

  return <Home token={token} />;
}