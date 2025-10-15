import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📸 Camera Notes App</Text>
      <Text style={styles.desc}>
        Ứng dụng giúp bạn chụp ảnh, thêm caption và lưu trữ nội bộ.
      </Text>
      <Text style={styles.note}>
        Hãy chọn tab "Camera" để bắt đầu chụp ảnh hoặc "Gallery" để xem ảnh đã lưu.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  desc: { fontSize: 16, textAlign: "center", marginBottom: 20 },
  note: { fontSize: 14, color: "gray", textAlign: "center" },
});
