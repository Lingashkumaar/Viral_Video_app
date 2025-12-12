import { View, Text, TextInput, TextInputProps } from 'react-native';
import { LucideIcon } from 'lucide-react-native';

interface InputProps extends TextInputProps {
  icon?: LucideIcon;
  label: string;
}

export default function CustomInput({ icon: Icon, label, ...props }: InputProps) {
  return (
    <View className="mb-4 w-full">
      <Text className="text-gray-400 mb-2 ml-1">{label}</Text>
      <View className="w-full h-14 bg-[#121212] rounded-2xl border border-slate-800 flex-row items-center px-4 focus:border-purple-500">
        {Icon && <Icon size={20} color="#6b7280" style={{ marginRight: 10 }} />}
        <TextInput 
          className="flex-1 text-white text-base"
          placeholderTextColor="#4b5563"
          {...props}
        />
      </View>
    </View>
  );
}