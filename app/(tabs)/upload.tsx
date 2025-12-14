import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function UploadScreen() {
  const router = useRouter();

  const [selectedFile, setSelectedFile] = useState<any>(null);
  const [isUploading, setIsUploading] = useState(false);

  /* =====================
     1. PICK FROM GALLERY
     ===================== */
  const pickFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["videos"], // ✅ correct for your Expo SDK
        quality: 1,
      });

      if (!result.canceled) {
        setSelectedFile(result.assets[0]);
      }
    } catch {
      Alert.alert("Error", "Could not open gallery");
    }
  };

  /* =====================
     2. RECORD VIDEO
     ===================== */
  const recordVideo = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        Alert.alert("Permission Required", "Camera permission is required");
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ["videos"], // ✅ correct
        quality: 1,
      });

      if (!result.canceled) {
        setSelectedFile(result.assets[0]);
      }
    } catch {
      Alert.alert("Error", "Could not open camera");
    }
  };

  /* =====================
     3. BROWSE FILES
     ===================== */
  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "video/*",
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        setSelectedFile(result.assets[0]);
      }
    } catch {
      Alert.alert("Error", "Could not open file browser");
    }
  };

  /* =====================
     4. UPLOAD (WEB + ANDROID + IOS SAFE)
     ===================== */
  const handleUpload = async () => {
    if (!selectedFile) {
      Alert.alert("No File", "Please select a video first");
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();

      if (Platform.OS === "web") {
        const res = await fetch(selectedFile.uri);
        const blob = await res.blob();
        formData.append("file", blob, selectedFile.fileName || "video.mp4");
      } else {
        formData.append("file", {
          uri: selectedFile.uri,
          name: selectedFile.fileName ?? "video.mp4",
          type: selectedFile.mimeType ?? "video/mp4",
        } as any);
      }

      const response = await fetch(
        "https://viral-video-7nsy.onrender.com/analyze",
        {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        },
      );

      const text = await response.text();
      if (!response.ok) throw new Error(text);

      const result = JSON.parse(text);

      router.push({
        pathname: "/AnalysisReport",
        params: { analysisData: JSON.stringify(result) },
      });

      setSelectedFile(null);
    } catch (e: any) {
      Alert.alert("Upload Failed", e.message);
    } finally {
      setIsUploading(false);
    }
  };

  /* =====================
     UI
     ===================== */
  return (
    <View className="flex-1 bg-[#020617] pt-12 px-5">
      {/* HEADER */}
      <View className="flex-row items-center mb-8">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back-outline" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-3xl font-bold">Upload Video</Text>
      </View>

      {/* DROP ZONE */}
      <View className="w-full h-72 border-2 border-dashed border-slate-800 rounded-3xl bg-[#0B0F19] items-center justify-center mb-8 relative overflow-hidden">
        <LinearGradient
          colors={["rgba(99,102,241,0.05)", "transparent"]}
          className="absolute w-full h-full"
        />

        {selectedFile ? (
          <View className="items-center p-4">
            <View className="w-20 h-20 bg-purple-500/10 rounded-full items-center justify-center mb-4 border border-purple-500/20">
              <Ionicons name="videocam-outline" size={40} color="#a855f7" />
            </View>
            <Text className="text-white font-bold text-xl mb-2">
              Ready to Analyze
            </Text>
            <Text className="text-slate-400 text-sm mb-6" numberOfLines={1}>
              {selectedFile.fileName ?? selectedFile.uri.split("/").pop()}
            </Text>

            <TouchableOpacity
              onPress={() => setSelectedFile(null)}
              className="bg-red-500/10 px-6 py-2.5 rounded-full border border-red-500/30 flex-row items-center"
            >
              <Ionicons name="close-outline" size={16} color="#ef4444" />
              <Text className="text-red-400 ml-2 font-bold">Remove</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View className="items-center">
            <Ionicons name="cloud-upload-outline" size={48} color="#6366f1" />
            <Text className="text-slate-300 text-lg mt-3">
              Choose or record a video
            </Text>
          </View>
        )}
      </View>

      {/* OPTIONS */}
      <View className="gap-y-4">
        <TouchableOpacity
          onPress={pickFromGallery}
          className="h-16 rounded-2xl bg-[#0F172A] flex-row items-center px-5 border border-slate-800"
        >
          <Ionicons name="image-outline" size={24} color="#3b82f6" />
          <Text className="text-white text-lg ml-4">Gallery</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={recordVideo}
          className="h-16 rounded-2xl bg-[#0F172A] flex-row items-center px-5 border border-slate-800"
        >
          <Ionicons name="videocam-outline" size={24} color="#3b82f6" />
          <Text className="text-white text-lg ml-4">Camera</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={pickDocument}
          className="h-16 rounded-2xl bg-[#0F172A] flex-row items-center px-5 border border-slate-800"
        >
          <Ionicons name="document-text-outline" size={24} color="#3b82f6" />
          <Text className="text-white text-lg ml-4">Browse Files</Text>
        </TouchableOpacity>
      </View>

      {/* UPLOAD BUTTON */}
      {selectedFile && (
        <View className="absolute bottom-6 left-4 right-4">
          <TouchableOpacity onPress={handleUpload} disabled={isUploading}>
            <LinearGradient
              colors={["#6366f1", "#a855f7"]}
              className="h-14 rounded-full flex-row items-center justify-center "
              style={{ borderRadius: 100 }}
            >
              {isUploading ? (
                <>
                  <ActivityIndicator color="white" />
                  <Text className="text-white font-bold text-lg ml-3">
                    Analyzing...
                  </Text>
                </>
              ) : (
                <Text className="text-white font-bold text-lg">
                  Start Analysis
                </Text>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
