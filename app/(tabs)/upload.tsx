import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { Image as ImageIcon, Video, FileText, Upload, X, ArrowLeft } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function UploadScreen() {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<any>(null);

  // --- 1. PICK FROM GALLERY ---
  const pickFromGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) setSelectedFile(result.assets[0]);
  };

  // --- 2. RECORD CAMERA ---
  const recordVideo = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (permission.granted) {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Videos,
        allowsEditing: true,
        quality: 1,
      });
      if (!result.canceled) setSelectedFile(result.assets[0]);
    } else {
      Alert.alert("Permission Denied", "Camera access is required.");
    }
  };

  // --- 3. BROWSE FILES ---
  const pickDocument = async () => {
    const result = await DocumentPicker.getDocumentAsync({ type: 'video/*' });
    if (!result.canceled) setSelectedFile(result.assets[0]);
  };

  // --- 4. UPLOAD ACTION ---
  const handleUpload = async () => {
    if (!selectedFile) return;
    setIsUploading(true);
    
    // MOCK UPLOAD (Replace with real fetch)
    setTimeout(() => {
      setIsUploading(false);
      Alert.alert("Success", "Analysis Started!");
      setSelectedFile(null);
    }, 2000);
  };

  return (
    <View className="flex-1 bg-[#000000] pt-12 px-5"> 
      {/* HEADER */}
      <View className="flex-row items-center mb-8">
        {/* Back Button (Optional, as per screenshot style) */}
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <ArrowLeft color="white" size={24} />
        </TouchableOpacity>
        <Text className="text-white text-3xl font-bold">Upload Video</Text>
      </View>

      {/* MAIN DROP ZONE */}
      <View className="w-full h-72 border-2 border-dashed border-slate-800 rounded-3xl bg-[#0B0F19] items-center justify-center mb-8 relative overflow-hidden">
        {/* Subtle Background Gradient for the box */}
        <LinearGradient
            colors={['rgba(99, 102, 241, 0.05)', 'transparent']}
            className="absolute w-full h-full"
        />

        {selectedFile ? (
          // SELECTED STATE
          <View className="items-center p-4">
            <View className="w-20 h-20 bg-purple-500/10 rounded-full items-center justify-center mb-4 border border-purple-500/20">
              <Video color="#a855f7" size={40} />
            </View>
            <Text className="text-white font-bold text-xl text-center mb-2">Ready to Analyze</Text>
            <Text className="text-slate-400 text-sm text-center mb-6 px-4" numberOfLines={1}>
              {selectedFile.uri.split('/').pop()}
            </Text>
            
            <TouchableOpacity 
              onPress={() => setSelectedFile(null)}
              className="bg-red-500/10 px-6 py-2.5 rounded-full border border-red-500/30 flex-row items-center"
            >
              <X size={16} color="#ef4444" />
              <Text className="text-red-400 text-sm font-bold ml-2">Remove Video</Text>
            </TouchableOpacity>
          </View>
        ) : (
          // EMPTY STATE
          <View className="items-center">
             {/* Icon matches screenshot style */}
            <View className="mb-4">
                <Upload color="#6366f1" size={48} />
            </View>
            <Text className="text-slate-300 text-lg font-medium mb-1">Drag & drop your video here</Text>
            <Text className="text-slate-500 text-sm">or choose from options below</Text>
          </View>
        )}
      </View>

      {/* OPTIONS LIST */}
      <View className="gap-y-4">
        {/* Option 1 */}
        <TouchableOpacity 
          onPress={pickFromGallery}
          className="w-full bg-[#0F172A] h-16 rounded-2xl flex-row items-center px-5 border border-slate-800 active:border-purple-500/50"
        >
          <ImageIcon color="#3b82f6" size={24} />
          <Text className="text-white font-semibold text-lg ml-4">Choose from Gallery</Text>
        </TouchableOpacity>

        {/* Option 2 */}
        <TouchableOpacity 
          onPress={recordVideo}
          className="w-full bg-[#0F172A] h-16 rounded-2xl flex-row items-center px-5 border border-slate-800 active:border-purple-500/50"
        >
          <Video color="#3b82f6" size={24} />
          <Text className="text-white font-semibold text-lg ml-4">Record with Camera</Text>
        </TouchableOpacity>

        {/* Option 3 */}
        <TouchableOpacity 
          onPress={pickDocument}
          className="w-full bg-[#0F172A] h-16 rounded-2xl flex-row items-center px-5 border border-slate-800 active:border-purple-500/50"
        >
          <FileText color="#3b82f6" size={24} />
          <Text className="text-white font-semibold text-lg ml-4">Browse Files</Text>
        </TouchableOpacity>
      </View>

      {/* START BUTTON (Floating at bottom) */}
      {selectedFile && (
        <View className="absolute bottom-6 left-4 right-4">
           <TouchableOpacity 
            onPress={handleUpload}
            disabled={isUploading}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#6366f1', '#a855f7']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className="w-full h-14 rounded-full flex-row items-center justify-center shadow-lg shadow-purple-500/40"
            >
              {isUploading ? (
                <>
                  <ActivityIndicator color="white" className="mr-3" />
                  <Text className="text-white font-bold text-lg">Uploading...</Text>
                </>
              ) : (
                <Text className="text-white font-bold text-lg">Start Analysis</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}

    </View>
  );
}