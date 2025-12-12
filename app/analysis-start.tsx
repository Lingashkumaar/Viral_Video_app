import { View, Text, Image, TouchableOpacity, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

export default function AnalysisStart() {
  const router = useRouter();
  
  // We can receive file data passed from the Upload page
  const params = useLocalSearchParams();
  const fileName = params.fileName || "summer_vlog_2024.mp4";
  const fileSize = params.fileSize || "24.5 MB";
  const fileUri = params.fileUri as string; // Actual image URI

  return (
    <View className="flex-1 bg-[#020617]">
      <StatusBar barStyle="light-content" />

      {/* 1. HEADER */}
      <View className="flex-row items-center px-4 pt-14 pb-4 bg-[#020617]">
        <TouchableOpacity 
          onPress={() => router.back()} 
          className="mr-4 p-2 bg-slate-800/50 rounded-full"
        >
          <ArrowLeft color="white" size={24} />
        </TouchableOpacity>
        <Text className="text-white text-2xl font-bold">Upload Video</Text>
      </View>

      <View className="flex-1 px-4 pt-4">
        
        {/* 2. THUMBNAIL IMAGE */}
        <View className="w-full h-64 rounded-3xl overflow-hidden mb-6 border border-slate-800 bg-slate-900 shadow-2xl shadow-black">
          {/* If we have a real file, show it. Otherwise show placeholder from screenshot */}
          <Image 
            source={fileUri ? { uri: fileUri } : { uri: 'https://images.unsplash.com/photo-1574717432707-c25c8587a3ea?q=80&w=1000' }} 
            className="w-full h-full opacity-90"
            resizeMode="cover"
          />
          {/* Play Icon Overlay (Optional visual touch) */}
          <View className="absolute w-full h-full items-center justify-center bg-black/20">
             <View className="w-16 h-16 bg-white/20 rounded-full items-center justify-center backdrop-blur-md">
                <View className="w-12 h-12 bg-white rounded-full items-center justify-center pl-1">
                   <View className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-black border-b-[8px] border-b-transparent" />
                </View>
             </View>
          </View>
        </View>

        {/* 3. FILE METADATA */}
        <View className="mb-8">
          {/* File Name Row */}
          <View className="flex-row justify-between items-center mb-3 border-b border-slate-800 pb-2">
            <Text className="text-slate-400 text-lg">File Name</Text>
            <Text className="text-white text-lg font-medium" numberOfLines={1}>
                {typeof fileName === 'string' && fileName.length > 20 ? '...' + fileName.slice(-15) : fileName}
            </Text>
          </View>

          {/* Duration Row (Mocked as we can't easily get duration without extra libs) */}
          <View className="flex-row justify-between items-center mb-3 border-b border-slate-800 pb-2">
            <Text className="text-slate-400 text-lg">Duration</Text>
            <Text className="text-white text-lg font-medium">3:42</Text>
          </View>

          {/* Size Row */}
          <View className="flex-row justify-between items-center mb-3 border-b border-slate-800 pb-2">
            <Text className="text-slate-400 text-lg">Size</Text>
            <Text className="text-white text-lg font-medium">{fileSize}</Text>
          </View>
        </View>

        {/* 4. ACTION BUTTONS */}
        <View className="gap-y-4">
          
          {/* Start Analysis Button (Purple) */}
          <TouchableOpacity 
            onPress={() => router.push('/(tabs)/insights')} // Go to Results Page
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#6366f1', '#a855f7']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className="w-full h-16 rounded-full flex-row items-center justify-center shadow-lg shadow-purple-500/30"
            >
              <Text className="text-white font-bold text-lg">Start Analysis</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Choose Different File Button (Dark) */}
          <TouchableOpacity 
            onPress={() => router.back()} // Go back to Pick File
            className="w-full h-16 bg-[#0f172a] border border-slate-800 rounded-full items-center justify-center"
          >
            <Text className="text-white font-bold text-lg">Choose Different File</Text>
          </TouchableOpacity>

        </View>
      </View>
    </View>
  );
}