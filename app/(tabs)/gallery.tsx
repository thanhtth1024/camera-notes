import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function GalleryScreen() {
  const [photos, setPhotos] = useState<any[]>([]);

  useEffect(() => {
    const loadPhotos = async () => {
      const saved = await AsyncStorage.getItem("photos");
      if (saved) setPhotos(JSON.parse(saved));
    };
    loadPhotos();
  }, []);

  if (!photos.length) {
    return (
      <View style={styles.container}>
        <Text>Chưa có ảnh nào được lưu</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {photos.map((item) => (
        <View key={item.id} style={styles.card}>
          <Image
            source={{ uri: `data:image/jpg;base64,${item.base64}` }}
            style={styles.image}
          />
          <Text style={styles.caption}>{item.caption}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", padding: 10 },
  card: {
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    width: "90%",
    alignItems: "center",
  },
  image: { width: "100%", height: 200, borderRadius: 10 },
  caption: { marginTop: 8, fontStyle: "italic" },
});
