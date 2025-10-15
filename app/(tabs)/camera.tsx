import AsyncStorage from "@react-native-async-storage/async-storage";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as FileSystem from "expo-file-system/legacy"; // ✅ dùng legacy để có readAsStringAsync
import React, { useRef, useState } from "react";
import { Alert, Button, Image, StyleSheet, TextInput, View } from "react-native";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [caption, setCaption] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const cameraRef = useRef<any>(null);

  if (!permission) return <View />;
  if (!permission.granted)
    return (
      <View style={styles.container}>
        <Button title="Cho phép truy cập camera" onPress={requestPermission} />
      </View>
    );

  // 📸 Chụp ảnh
  const takePhoto = async () => {
    try {
      const photo = await cameraRef.current.takePictureAsync();
      setPhotoUri(photo.uri);
    } catch (err) {
      console.error(err);
      Alert.alert("❌ Lỗi khi chụp ảnh!");
    }
  };

  // 💾 Lưu ảnh
  const savePhoto = async () => {
    if (!photoUri) return Alert.alert("Chưa chụp ảnh!");

    try {
      const fileName = `photo_${Date.now()}.jpg`;

      // 🔄 Đọc file ảnh dưới dạng base64
      const base64Data = await FileSystem.readAsStringAsync(photoUri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      const newNote = {
        id: Date.now(),
        caption,
        base64: base64Data,
        createdAt: new Date().toISOString(),
      };

      // 🧠 Lưu vào AsyncStorage
      const existing = await AsyncStorage.getItem("photos");
      const updated = existing ? [...JSON.parse(existing), newNote] : [newNote];
      await AsyncStorage.setItem("photos", JSON.stringify(updated));

      setCaption("");
      setPhotoUri(null);
      Alert.alert("✅ Ảnh đã được lưu thành công!");
    } catch (error) {
      console.error(error);
      Alert.alert("❌ Lưu ảnh thất bại!");
    }
  };

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} ref={cameraRef} />
      <TextInput
        style={styles.input}
        placeholder="Nhập caption..."
        value={caption}
        onChangeText={setCaption}
      />
      <Button title="📸 Chụp ảnh" onPress={takePhoto} />
      {photoUri && (
        <>
          <Image source={{ uri: photoUri }} style={styles.preview} />
          <Button title="💾 Lưu ảnh" onPress={savePhoto} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  camera: { flex: 1, borderRadius: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginVertical: 10,
  },
  preview: { width: "100%", height: 200, marginVertical: 10 },
});
