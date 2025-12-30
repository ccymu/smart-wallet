import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

type Period = 'week' | 'month' | 'year';

interface TimeRangeFilterProps {
    selectedPeriod: Period;
    onSelectPeriod: (period: Period) => void;
}

export default function TimeRangeFilter({ selectedPeriod, onSelectPeriod }: TimeRangeFilterProps) {
    const periods: { label: string; value: Period }[] = [
        { label: '周', value: 'week' },
        { label: '月', value: 'month' },
        { label: '年', value: 'year' },
    ];

    return (
        <View className="flex-row bg-gray-200 p-1 rounded-full mb-6">
            {periods.map((period) => {
                const isSelected = selectedPeriod === period.value;
                return (
                    <TouchableOpacity
                        key={period.value}
                        onPress={() => onSelectPeriod(period.value)}
                        className={`flex-1 py-2 rounded-full items-center justify-center ${isSelected ? 'bg-white shadow-sm' : 'bg-transparent'
                            }`}
                    >
                        <Text
                            className={`text-sm font-medium ${isSelected ? 'text-gray-900' : 'text-gray-500'
                                }`}
                        >
                            {period.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}