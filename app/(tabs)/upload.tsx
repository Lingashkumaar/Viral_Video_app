import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Platform,
} from "react-native";
import {
  Image as ImageIcon,
  Video,
  FileText,
  Upload,
  X,
  ArrowLeft,
} from "lucide-react-native";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function UploadScreen() {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<any>(null);

  // --- 1. PICK FROM GALLERY ---
  const pickFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: "Videos" as any, // Use string to avoid deprecation issues
        allowsEditing: true,
        quality: 1,
      });
      if (!result.canceled) setSelectedFile(result.assets[0]);
    } catch (error) {
      Alert.alert("Error", "Could not open gallery.");
    }
  };

  // --- 2. RECORD CAMERA ---
  const recordVideo = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (permission.granted) {
        const result = await ImagePicker.launchCameraAsync({
          mediaTypes: "Videos" as any,
          allowsEditing: true,
          quality: 1,
        });
        if (!result.canceled) setSelectedFile(result.assets[0]);
      } else {
        Alert.alert("Permission Denied", "Camera access is required.");
      }
    } catch (error) {
      Alert.alert("Error", "Could not open camera.");
    }
  };

  // --- 3. BROWSE FILES ---
  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: "video/*" });
      if (!result.canceled) setSelectedFile(result.assets[0]);
    } catch (error) {
      Alert.alert("Error", "Could not open file browser.");
    }
  };

  // --- 4. UPLOAD ACTION (BLOB FIX) ---
  const handleUpload = async () => {
    if (!selectedFile) {
      Alert.alert("No File", "Please select a video first.");
      return;
    }

    setIsUploading(true);

    try {
      console.log("1. Reading file into memory...");

      // STEP 1: Fetch the file from local storage to create a Blob
      // This bypasses the "object Object" serialization bug
      const fileResponse = await fetch(selectedFile.uri);
      const blob = await fileResponse.blob();

      console.log("2. Blob created:", blob.size, blob.type);

      // STEP 2: Append the Blob to FormData
      const formData = new FormData();
      formData.append("file", blob, "video.mp4");

      console.log("3. Sending to API...");

      // STEP 3: Send the Request
      const response = await fetch(
        "https://viral-video-7nsy.onrender.com/analyze",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
            // Do NOT set Content-Type; fetch sets it automatically with the boundary
          },
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(JSON.stringify(result) || "Server Error");
      }

      console.log("Success:", result);

      // STEP 4: Success Navigation
      router.push({
        pathname: "/analysis-result",
        params: { analysisData: JSON.stringify(result) },
      });

      setSelectedFile(null);
    } catch (error: any) {
      console.error("Upload Failed:", error);
      Alert.alert("Upload Failed", "Error: " + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <View className="flex-1 bg-[#020617] pt-12 px-5">
      {/* HEADER */}
      <View className="flex-row items-center mb-8">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <ArrowLeft color="white" size={24} />
        </TouchableOpacity>
        <Text className="text-white text-3xl font-bold">Upload Video</Text>
      </View>

      {/* MAIN DROP ZONE */}
      <View className="w-full h-72 border-2 border-dashed border-slate-800 rounded-3xl bg-[#0B0F19] items-center justify-center mb-8 relative overflow-hidden">
        <LinearGradient
          colors={["rgba(99, 102, 241, 0.05)", "transparent"]}
          className="absolute w-full h-full"
        />

        {selectedFile ? (
          // SELECTED STATE
          <View className="items-center p-4">
            <View className="w-20 h-20 bg-purple-500/10 rounded-full items-center justify-center mb-4 border border-purple-500/20">
              <Video color="#a855f7" size={40} />
            </View>
            <Text className="text-white font-bold text-xl text-center mb-2">
              Ready to Analyze
            </Text>
            <Text
              className="text-slate-400 text-sm text-center mb-6 px-4"
              numberOfLines={1}
            >
              {selectedFile.fileName || selectedFile.uri.split("/").pop()}
            </Text>

            <TouchableOpacity
              onPress={() => setSelectedFile(null)}
              className="bg-red-500/10 px-6 py-2.5 rounded-full border border-red-500/30 flex-row items-center"
            >
              <X size={16} color="#ef4444" />
              <Text className="text-red-400 text-sm font-bold ml-2">
                Remove Video
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          // EMPTY STATE
          <View className="items-center">
            <View className="mb-4">
              <Upload color="#6366f1" size={48} />
            </View>
            <Text className="text-slate-300 text-lg font-medium mb-1">
              Drag & drop your video here
            </Text>
            <Text className="text-slate-500 text-sm">
              or choose from options below
            </Text>
          </View>
        )}
      </View>

      {/* OPTIONS LIST */}
      <View className="gap-y-4">
        {/* Gallery */}
        <TouchableOpacity
          onPress={pickFromGallery}
          className="w-full bg-[#0F172A] h-16 rounded-2xl flex-row items-center px-5 border border-slate-800 active:border-purple-500/50"
        >
          <ImageIcon color="#3b82f6" size={24} />
          <Text className="text-white font-semibold text-lg ml-4">
            Choose from Gallery
          </Text>
        </TouchableOpacity>

        {/* Camera */}
        <TouchableOpacity
          onPress={recordVideo}
          className="w-full bg-[#0F172A] h-16 rounded-2xl flex-row items-center px-5 border border-slate-800 active:border-purple-500/50"
        >
          <Video color="#3b82f6" size={24} />
          <Text className="text-white font-semibold text-lg ml-4">
            Record with Camera
          </Text>
        </TouchableOpacity>

        {/* Files */}
        <TouchableOpacity
          onPress={pickDocument}
          className="w-full bg-[#0F172A] h-16 rounded-2xl flex-row items-center px-5 border border-slate-800 active:border-purple-500/50"
        >
          <FileText color="#3b82f6" size={24} />
          <Text className="text-white font-semibold text-lg ml-4">
            Browse Files
          </Text>
        </TouchableOpacity>
      </View>

      {/* START BUTTON */}
      {selectedFile && (
        <View className="absolute bottom-6 left-4 right-4">
          <TouchableOpacity
            onPress={handleUpload}
            disabled={isUploading}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={["#6366f1", "#a855f7"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className="w-full h-14 rounded-full flex-row items-center justify-center shadow-lg shadow-purple-500/40"
            >
              {isUploading ? (
                <>
                  <ActivityIndicator color="white" className="mr-3" />
                  <Text className="text-white font-bold text-lg">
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
