import React from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTransactionStore } from '../../store/useTransactionStore';
import { CATEGORIES } from '../../utils/categories';

export default function StatisticsScreen() {
    const { transactions } = useTransactionStore();

    // 简单的统计逻辑：按分类汇总
    const stats = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, curr) => {
            const existing = acc.find(i => i.name === curr.category);
            if (existing) existing.total += Number(curr.amount);
            else acc.push({ name: curr.category, total: Number(curr.amount) });
            return acc;
        }, [] as { name: string, total: number }[]);

    const totalExpense = stats.reduce((sum, item) => sum + item.total, 0);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>收支统计</Text>
            </View>

            <ScrollView contentContainerStyle={{ padding: 20 }}>
                {/* 总支出卡片 */}
                <View style={styles.summaryCard}>
                    <Text style={styles.summaryLabel}>本月总支出</Text>
                    <Text style={styles.summaryValue}>¥{totalExpense.toFixed(2)}</Text>
                </View>

                <Text style={styles.sectionTitle}>分类排行</Text>

                {stats.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={{ color: '#9ca3af' }}>暂无支出数据</Text>
                    </View>
                ) : (
                    stats.map((item, index) => {
                        const category = CATEGORIES.find(c => c.name === item.name);
                        const percent = totalExpense > 0 ? (item.total / totalExpense) * 100 : 0;

                        return (
                            <View key={index} style={styles.statRow}>
                                <View style={styles.rowHeader}>
                                    <Text style={styles.catName}>{item.name}</Text>
                                    <Text style={styles.catAmount}>¥{item.total}</Text>
                                </View>
                                {/* 简单的进度条 */}
                                <View style={styles.progressBarBg}>
                                    <View style={[styles.progressBarFill, { width: `${percent}%`, backgroundColor: category?.color || '#ccc' }]} />
                                </View>
                                <Text style={styles.percentText}>{percent.toFixed(1)}%</Text>
                            </View>
                        );
                    })
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    header: { padding: 20, backgroundColor: 'white', alignItems: 'center' },
    headerTitle: { fontSize: 18, fontWeight: 'bold' },
    summaryCard: { backgroundColor: '#6366f1', borderRadius: 20, padding: 25, marginBottom: 30, alignItems: 'center', shadowColor: '#6366f1', shadowOpacity: 0.3, shadowRadius: 10, elevation: 5 },
    summaryLabel: { color: '#e0e7ff', marginBottom: 5 },
    summaryValue: { color: 'white', fontSize: 36, fontWeight: 'bold' },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#374151' },
    emptyState: { padding: 40, alignItems: 'center', backgroundColor: 'white', borderRadius: 16 },
    statRow: { backgroundColor: 'white', padding: 15, borderRadius: 12, marginBottom: 10 },
    rowHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    catName: { fontWeight: '600', color: '#374151' },
    catAmount: { fontWeight: 'bold' },
    progressBarBg: { height: 6, backgroundColor: '#f3f4f6', borderRadius: 3, overflow: 'hidden' },
    progressBarFill: { height: '100%', borderRadius: 3 },
    percentText: { fontSize: 10, color: '#9ca3af', marginTop: 4, textAlign: 'right' }
});