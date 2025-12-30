import React from 'react';
import { View, Text } from 'react-native';

interface BalanceCardProps {
    totalBalance: number;
    income?: number;
    expense?: number;
    accountCount: number;
}

const BalanceCard: React.FC<BalanceCardProps> = ({
    totalBalance,
    income = 0,
    expense = 0,
    accountCount
}) => {
    // 格式化金额
    const formatAmount = (amount: number): string => {
        return new Intl.NumberFormat('zh-CN', {
            style: 'currency',
            currency: 'CNY'
        }).format(amount);
    };

    return (
        <View className="bg-pink-500 rounded-2xl p-6 shadow-lg">
            <View className="flex-row justify-between items-start">
                <View className="flex-1">
                    <Text className="text-white/80 text-sm font-medium">总余额</Text>
                    <Text className="text-white text-3xl font-bold mt-1">
                        {formatAmount(totalBalance)}
                    </Text>
                    <View className="flex-row mt-3 space-x-4">
                        <View>
                            <Text className="text-white/80 text-xs">收入</Text>
                            <Text className="text-white text-sm font-semibold mt-1">
                                {formatAmount(income)}
                            </Text>
                        </View>
                        <View>
                            <Text className="text-white/80 text-xs">支出</Text>
                            <Text className="text-white text-sm font-semibold mt-1">
                                {formatAmount(expense)}
                            </Text>
                        </View>
                    </View>
                </View>
                <View className="bg-white/20 rounded-full px-3 py-1">
                    <Text className="text-white text-xs font-medium">
                        {accountCount} 账户
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default BalanceCard;