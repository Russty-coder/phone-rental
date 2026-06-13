import React, { useEffect, useState } from "react";
import { View, Text, Button, FlatList } from "react-native";
import { getPhones, rent } from "../api";

export default function Home({ token }) {
  const [phones, setPhones] = useState([]);

  const load = async () => {
    const res = await getPhones(token);
    setPhones(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text>📱 Phones</Text>

      <FlatList
        data={phones}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 10 }}>
            <Text>{item.name} - {item.model}</Text>
            <Text>Status: {item.status}</Text>

            {item.status === "available" && (
              <Button
                title="Rent"
                onPress={() =>
                  rent(
                    { phone_id: item.id, customer: "mobile-user" },
                    token
                  )
                }
              />
            )}
          </View>
        )}
      />
    </View>
  );
}