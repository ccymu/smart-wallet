// app/login.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Wallet, ArrowRight } from 'lucide-react-native';

export default function LoginScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <View className="flex-1 bg-white px-8 justify-center">
            <View className="items-center mb-12">
                <View className="w-20 h-20 bg-indigo-600 rounded-3xl items-center justify-center mb-4 shadow-lg shadow-indigo-200">
                    <Wallet size={40} color="white" />
                </View>
                <Text className="text-3xl font-bold text-gray-900">Smart Wallet</Text>
                <Text className="text-gray-500 mt-2">AI 驱动的智能记账助手</Text>
            </View>

            <View className="space-y-4">
                <TextInput
                    className="bg-gray-50 p-4 rounded-xl text-gray-900 border border-gray-100"
                    placeholder="请输入邮箱"
                    value={email}
                    onChangeText={setEmail}
                />
                <TextInput
                    className="bg-gray-50 p-4 rounded-xl text-gray-900 border border-gray-100 mb-6"
                    placeholder="请输入密码"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <TouchableOpacity
                    onPress={() => router.replace('/(tabs)')} // 这是一个作弊跳转，直接进首页，足够截图了
                    className="bg-indigo-600 py-4 rounded-xl items-center flex-row justify-center shadow-lg shadow-indigo-200"
                >
                    <Text className="text-white font-bold text-lg mr-2">立即登录</Text>
                    <ArrowRight size={20} color="white" />
                </TouchableOpacity>
            </View>
        </View>
    );
}