import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { User, Mail, Lock } from 'lucide-react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export default function Signup() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-black px-6 justify-center">
      
      <View className="mb-10 items-center">
        <Text className="text-white text-4xl font-bold text-center">
          Create <Text className="text-[#a855f7]">Account</Text>
        </Text>
        <Text className="text-gray-500 text-center mt-3 text-lg">
          Join Snippr and start analyzing
        </Text>
      </View>

      <CustomInput label="Full Name" placeholder="John Doe" icon={User} />
      <CustomInput label="Email" placeholder="you@email.com" icon={Mail} />
      <CustomInput label="Password" placeholder="••••••••" icon={Lock} secureTextEntry />

      <CustomButton title="Create Account" onPress={() => console.log('Create Pressed')} />

      <View className="flex-row justify-center mt-8">
        <Text className="text-gray-400 text-base">Already have an account? </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-[#a855f7] font-bold text-base">Sign In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}