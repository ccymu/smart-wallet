import React, { useState } from 'react';
import { View, Text, ScrollView, Alert, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    User,
    Database,
    Moon,
    Shield,
    Info,
    LogOut,
    ChevronRight
} from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { useTransactionStore } from '@/store/useTransactionStore';
import { useAccountStore } from '@/store/useAccountStore';

interface ProfileItemProps {
    icon: React.ReactNode;
    title: string;
    onPress?: () => void;
    showSwitch?: boolean;
    switchValue?: boolean;
    onSwitchChange?: (value: boolean) => void;
}

function ProfileItem({ icon, title, onPress, showSwitch, switchValue, onSwitchChange }: ProfileItemProps) {
    const { colorScheme } = useColorScheme();
    const isDark = colorScheme === 'dark';

    return (
        <TouchableOpacity
            className={`flex-row items-center justify-between p-4 active:opacity-70 border-b last:border-b-0 ${isDark
                    ? 'bg-gray-800 border-gray-700 active:bg-gray-700'
                    : 'bg-white border-gray-100 active:bg-gray-50'
                }`}
            onPress={onPress}
            activeOpacity={0.7}
            disabled={showSwitch}
        >
            <View className="flex-row items-center">
                <View className={`w-8 h-8 rounded-lg items-center justify-center mr-3 ${isDark ? 'bg-gray-700' : 'bg-gray-50'
                    }`}>
                    {icon}
                </View>
                <Text className={`text-base font-medium ${isDark ? 'text-gray-100' : 'text-gray-900'
                    }`}>
                    {title}
                </Text>
            </View>
            {showSwitch ? (
                <Switch
                    value={switchValue}
                    onValueChange={onSwitchChange}
                    trackColor={{ false: '#d1d5db', true: '#3b82f6' }}
                    thumbColor={switchValue ? '#ffffff' : '#ffffff'}
                    ios_backgroundColor="#d1d5db"
                />
            ) : (
                <ChevronRight size={20} color={isDark ? '#6b7280' : '#9ca3af'} />
            )}
        </TouchableOpacity>
    );
}

export default function ProfileScreen() {
    const { clearAll: clearTransactions } = useTransactionStore();
    const { clearAll: clearAccounts } = useAccountStore();
    const [isClearing, setIsClearing] = useState(false);

    // 深色模式状态管理
    const { colorScheme, toggleColorScheme } = useColorScheme();
    const isDark = colorScheme === 'dark';

    const handleDataManagement = async () => {
        Alert.alert(
            '数据管理',
            '确定要清空所有数据吗？',
            [
                {
                    text: '取消',
                    style: 'cancel'
                },
                {
                    text: '确定',
                    style: 'destructive',
                    onPress: async () => {
                        setIsClearing(true);
                        try {
                            const [transactionSuccess, accountSuccess] = await Promise.all([
                                clearTransactions(),
                                clearAccounts()
                            ]);

                            if (transactionSuccess && accountSuccess) {
                                Alert.alert('成功', '所有数据已清空');
                            } else {
                                Alert.alert('警告', '部分数据清空失败，请重试');
                            }
                        } catch (error) {
                            Alert.alert('错误', '清空数据失败，请重试');
                        } finally {
                            setIsClearing(false);
                        }
                    }
                }
            ]
        );
    };

    const handleDarkModeToggle = (enabled: boolean) => {
        // 直接切换深色模式
        try {
            toggleColorScheme();
            console.log('🔧 [DEBUG] 深色模式切换:', enabled ? '开启' : '关闭');
        } catch (error) {
            console.warn('❌ [DEBUG] 深色模式切换失败:', error);
            Alert.alert('提示', '深色模式切换失败，请重试');
        }
    };

    const handlePrivacyPolicy = () => {
        Alert.alert('隐私政策', '隐私政策内容将在后续版本中完善');
    };

    const handleAbout = () => {
        Alert.alert('关于我们', '个人记账助手 v1.0.0\\n\\n一款简单易用的个人财务管理应用');
    };

    const handleLogout = () => {
        Alert.alert('退出登录', '退出登录功能将在后续版本中推出');
    };

    return (
        <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`} edges={['top']}>
            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* 顶部粉色渐变背景卡片 */}
                <View className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-b-3xl pt-12 pb-8 px-6">
                    <View className="items-center">
                        <View className="w-20 h-20 rounded-full bg-white/20 items-center justify-center mb-4">
                            <User size={32} color="white" />
                        </View>
                        <Text className="text-2xl font-bold text-white">
                            My User
                        </Text>
                        <Text className="text-pink-100 mt-1">
                            欢迎使用个人记账助手
                        </Text>
                    </View>
                </View>

                {/* 设置列表 */}
                <View className={`rounded-2xl mx-4 mt-6 overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-white'
                    }`}>
                    <ProfileItem
                        icon={<Database size={20} color="#3b82f6" />}
                        title="数据管理"
                        onPress={handleDataManagement}
                    />
                    <ProfileItem
                        icon={<Moon size={20} color="#8b5cf6" />}
                        title="深色模式"
                        showSwitch={true}
                        switchValue={isDark}
                        onSwitchChange={handleDarkModeToggle}
                    />
                    <ProfileItem
                        icon={<Shield size={20} color="#10b981" />}
                        title="隐私政策"
                        onPress={handlePrivacyPolicy}
                    />
                    <ProfileItem
                        icon={<Info size={20} color="#6b7280" />}
                        title="关于我们"
                        onPress={handleAbout}
                    />
                </View>

                {/* 退出登录按钮 */}
                <TouchableOpacity
                    className="mx-4 mt-6 bg-red-600 rounded-xl p-4 items-center active:bg-red-700"
                    onPress={handleLogout}
                    activeOpacity={0.7}
                >
                    <Text className="text-white font-semibold">
                        退出登录
                    </Text>
                </TouchableOpacity>

                {/* 版本信息 */}
                <View className="mx-4 mt-8 mb-10">
                    <Text className={`text-center text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                        v1.0.0
                    </Text>
                </View>
            </ScrollView>

            {/* 清空数据加载状态 */}
            {isClearing && (
                <View className="absolute inset-0 bg-black/50 justify-center items-center">
                    <View className={`rounded-lg p-6 ${isDark ? 'bg-gray-800' : 'bg-white'
                        }`}>
                        <Text className={`font-medium ${isDark ? 'text-gray-100' : 'text-gray-800'
                            }`}>
                            正在清空数据...
                        </Text>
                    </View>
                </View>
            )}
        </SafeAreaView>
    );
}