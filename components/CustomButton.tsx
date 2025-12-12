import { Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'google';
}

export default function CustomButton({ title, onPress, variant = 'primary' }: ButtonProps) {
  // GOOGLE BUTTON STYLE
  if (variant === 'google') {
    return (
      <TouchableOpacity 
        onPress={onPress}
        className="w-full h-14 border border-slate-700  flex-row items-center justify-center mt-4 active:bg-slate-900"
        style={{ borderRadius: 30 }}
      >
        
        {/* You can replace this View with a Google Icon SVG if you have one */}
        <View className="mr-3">
            <Text className="text-white font-bold">G</Text>
        </View>
        <Text className="text-white font-bold text-lg">{title}</Text> 
      </TouchableOpacity>
    );
  }

  // PRIMARY GRADIENT BUTTON STYLE
  return (
    <TouchableOpacity onPress={onPress} className="w-full mt-6 active:opacity-80">
      <LinearGradient
        // These colors match your purple/blue design
        colors={['#5b7fff', '#a855f7']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        className="w-full h-14 rounded-full items-center justify-center"
        style={{borderRadius:100}}
      >
        <Text className="text-white font-bold text-lg">{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}