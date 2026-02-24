import { Text, View, Image, Pressable } from 'react-native';
import { Link } from 'expo-router';
import AppIndex from '../assets/AppIndex.png';

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-[#1a3be8] items-center justify-between py-16 px-6">
      
      {/* Top badge */}
      <View className="border border-white rounded-full px-4 py-1.5">
        <Text className="text-white text-sm font-semibold">Holiday Market</Text>
      </View>

      {/* Title & subtitle */}
      <View className="items-center gap-3">
        <Text className="text-white text-4xl font-black text-center uppercase leading-tight">
          Define Yourself In Your Unique Way
        </Text>
        <Text className="text-white text-sm text-center opacity-80">
          With Alsegura as your developer
        </Text>
      </View>

      {/* Product image */}
      <View style={{ width: '100%', height: '40%', borderRadius: 24, overflow: 'hidden' }}>
        <Image
          source={AppIndex}
          style={{ width: '100%', height: '100%' }}
          resizeMode="cover"
          width={250}
        />
      </View>

      {/* CTA Button */}
      <Link href="/home" asChild>
        <Pressable className="bg-green-400 px-9 py-4 rounded-full flex-row items-center gap-2">
          <Text className="text-black font-bold text-base">Get Started  →</Text>
        </Pressable>
      </Link>

    </View>
  );
}
