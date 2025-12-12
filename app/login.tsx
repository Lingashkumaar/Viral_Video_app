import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Mail, Lock } from 'lucide-react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export default function Login() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-black px-6 justify-center">
      {/* Header */}
      <View className="mb-10">
        <Text className="text-white text-4xl font-bold text-center">
          Welcome to <Text className="text-purple-500">Snippr</Text>
        </Text>
        <Text className="text-gray-500 text-center mt-2 text-lg">
          Sign in to continue analyzing
        </Text>
      </View>

      {/* Form */}
      <CustomInput label="Email" placeholder="you@email.com" icon={Mail} />
      <CustomInput label="Password" placeholder="••••••••" icon={Lock} secureTextEntry />

      <CustomButton title="Login" onPress={() =>  router.replace('/(tabs)/home')} />

      <View className="flex-row items-center my-6">
        <View className="flex-1 h-[1px] bg-slate-800" />
        <Text className="text-slate-500 mx-4">or</Text>
        <View className="flex-1 h-[1px] bg-slate-800" />
      </View>

      <CustomButton 
        title="Continue with Google" 
        variant="google" 
        onPress={() => console.log('Google')} 
      />

      {/* Footer Link */}
      <View className="flex-row justify-center mt-8">
        <Text className="text-gray-400">Don't have an account? </Text>
        <TouchableOpacity onPress={() => router.push('/signup')}>
          <Text className="text-purple-500 font-bold">Create Account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}