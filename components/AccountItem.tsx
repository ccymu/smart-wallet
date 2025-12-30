import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Wallet, Building, CreditCard, PiggyBank, TrendingUp, Landmark } from 'lucide-react-native';

interface AccountItemProps {
    id: string;
    name: string;
    balance: number;
    icon: string;
    isDefault?: boolean;
    onPress?: () => void;
}

const AccountItem: React.FC<AccountItemProps> = ({
    name,
    balance,
    icon,
    isDefault = false,
    onPress
}) => {
    // 格式化金额
    const formatAmount = (amount: number): string => {
        return new Intl.NumberFormat('zh-CN', {
            style: 'currency',
            currency: 'CNY'
        }).format(amount);
    };

    // 图标映射
    const getAccountIcon = (iconName: string) => {
        const iconProps = { size: 24, color: '#f472b6' };

        const iconMap: Record<string, React.ReactNode> = {
            'wallet': <Wallet {...iconProps} />,
            'bank': <Building {...iconProps} />,
            'card': <CreditCard {...iconProps} />,
            'cash': <Landmark {...iconProps} />,
            'savings': <PiggyBank {...iconProps} />,
            'investment': <TrendingUp {...iconProps} />,
            'default': <Wallet {...iconProps} />
        };

        return iconMap[iconName] || iconMap['default'];
    };

    return (
        <TouchableOpacity
            className="bg-white rounded-xl p-4 mb-3 mx-4 shadow-sm active:bg-gray-50"
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View className="flex-row items-center justify-between">
                <View className="flex-row items-center flex-1">
                    <View className="w-12 h-12 bg-pink-50 rounded-xl justify-center items-center">
                        {getAccountIcon(icon)}
                    </View>
                    <View className="ml-3 flex-1">
                        <View className="flex-row items-center">
                            <Text className="text-lg font-semibold text-gray-800" numberOfLines={1}>
                                {name}
                            </Text>
                            {isDefault && (
                                <View className="ml-2 bg-sky-100 px-2 py-1 rounded-full">
                                    <Text className="text-sky-600 text-xs font-medium">默认</Text>
                                </View>
                            )}
                        </View>
                        <Text className="text-gray-500 text-sm mt-1">
                            {icon === 'wallet' ? '钱包账户' :
                                icon === 'bank' ? '银行账户' :
                                    icon === 'card' ? '信用卡' :
                                        icon === 'savings' ? '储蓄账户' :
                                            icon === 'investment' ? '投资账户' : '其他账户'}
                        </Text>
                    </View>
                </View>
                <View className="items-end">
                    <Text
                        className={`text-lg font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}
                    >
                        {formatAmount(balance)}
                    </Text>
                    <Text className="text-gray-400 text-xs mt-1">
                        {balance >= 0 ? '余额' : '欠款'}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

export default AccountItem;