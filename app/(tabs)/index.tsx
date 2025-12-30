import React, { useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import { Plus, Bell, Sparkles } from 'lucide-react-native';
import { useTransactionStore } from '../../store/useTransactionStore';
import { useAccountStore } from '../../store/useAccountStore';
import BalanceCard from '../../components/BalanceCard';
import TransactionItem from '../../components/TransactionItem';

const HomeScreen = () => {
  const router = useRouter();
  const { transactions, fetchTransactions, loading } = useTransactionStore();
  const { accounts, getTotalBalance } = useAccountStore();

  // 安全获取总余额
  const safeTotalBalance = getTotalBalance ? getTotalBalance() : 0;

  useFocusEffect(
    useCallback(() => {
      fetchTransactions();
    }, [])
  );

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" />
      <SafeAreaView className="flex-1">
        <ScrollView
          contentContainerStyle={{ paddingBottom: 100 }}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchTransactions} />}
        >
          {/* 顶部栏 */}
          <View className="flex-row justify-between items-center px-6 pt-4 mb-6">
            <View>
              <Text className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">
                {new Date().toLocaleDateString('zh-CN', { weekday: 'long', month: 'long', day: 'numeric' })}
              </Text>
              <Text className="text-2xl font-extrabold text-gray-900">我的钱包</Text>
            </View>
            <TouchableOpacity onPress={() => router.push('/(tabs)/profile')} className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm border border-gray-100">
              <Bell size={20} color="#374151" />
              <View className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white" />
            </TouchableOpacity>
          </View>

          {/* 资产卡片区域 */}
          <View className="px-6 mb-8">
            <BalanceCard totalBalance={safeTotalBalance} accountCount={accounts?.length || 1} />
          </View>

          {/* AI 分析卡片 (高亮显示) */}
          <TouchableOpacity
            onPress={() => router.push('/ai-analysis')}
            className="mx-6 mb-8 overflow-hidden rounded-2xl shadow-lg shadow-indigo-200"
          >
            <View className="bg-indigo-600 p-5 flex-row items-center justify-between">
              <View className="flex-1">
                <View className="flex-row items-center mb-1">
                  <Sparkles size={16} color="#fbbf24" style={{ marginRight: 6 }} />
                  <Text className="text-indigo-100 font-bold text-xs uppercase">AI 财务顾问</Text>
                </View>
                <Text className="text-white font-bold text-lg">生成本周财务周报</Text>
                <Text className="text-indigo-200 text-xs mt-1">发现 2 笔异常支出，点击查看详情</Text>
              </View>
              <View className="w-10 h-10 bg-white/20 rounded-full items-center justify-center">
                <Text className="text-white text-lg">→</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* 交易列表 */}
          <View className="px-6 flex-1">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-bold text-gray-900">最近账单</Text>
              <TouchableOpacity onPress={() => router.push('/(tabs)/statistics')}>
                <Text className="text-indigo-600 text-sm font-medium">查看统计</Text>
              </TouchableOpacity>
            </View>

            {transactions.length === 0 ? (
              <View className="bg-white py-12 px-6 rounded-3xl items-center justify-center border border-dashed border-gray-200">
                <View className="w-16 h-16 bg-gray-50 rounded-full items-center justify-center mb-4">
                  <Plus size={24} color="#9ca3af" />
                </View>
                <Text className="text-gray-400 font-medium">还没有记过账</Text>
                <Text className="text-gray-300 text-xs mt-1">点击右下角 "+" 记一笔吧</Text>
              </View>
            ) : (
              transactions.map((item) => (
                <TransactionItem key={item.id} transaction={item} />
              ))
            )}
          </View>
        </ScrollView>

        {/* 悬浮记账按钮 */}
        <TouchableOpacity
          onPress={() => router.push('/(modals)/add-transaction')}
          className="absolute bottom-6 right-6 w-16 h-16 bg-gray-900 rounded-full items-center justify-center shadow-2xl shadow-gray-500/50"
          activeOpacity={0.8}
        >
          <Plus color="white" size={32} strokeWidth={3} />
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

export default HomeScreen;