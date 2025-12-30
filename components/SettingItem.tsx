import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronRight } from 'lucide-react-native';

interface SettingItemProps {
    icon: React.ReactNode;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    isDestructive?: boolean;
    showArrow?: boolean;
}

export default function SettingItem({
    icon,
    title,
    subtitle,
    onPress,
    isDestructive = false,
    showArrow = true
}: SettingItemProps) {
    return (
        <TouchableOpacity
            className="flex-row items-center justify-between py-4 px-4 bg-white rounded-lg mb-2"
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View className="flex-row items-center flex-1">
                <View className="mr-3">
                    {icon}
                </View>
                <View className="flex-1">
                    <Text
                        className={`text-base font-medium ${isDestructive ? 'text-red-500' : 'text-gray-900'}`}
                    >
                        {title}
                    </Text>
                    {subtitle && (
                        <Text className="text-sm text-gray-500 mt-1">
                            {subtitle}
                        </Text>
                    )}
                </View>
            </View>

            {showArrow && (
                <ChevronRight
                    size={20}
                    color={isDestructive ? '#ef4444' : '#9ca3af'}
                />
            )}
        </TouchableOpacity>
    );
}