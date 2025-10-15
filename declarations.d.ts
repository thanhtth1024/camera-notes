declare module "expo-file-system" {
  export const documentDirectory: string | null;
  export const cacheDirectory: string | null;
  export function copyAsync(options: { from: string; to: string }): Promise<void>;
  // bạn có thể thêm các hàm khác nếu cần
}
