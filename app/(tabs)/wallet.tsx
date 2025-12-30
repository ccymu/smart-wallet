import React, { useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router'; // 👈 引入路由
import { Wallet, Plus } from 'lucide-react-native';
import { useAccountStore } from '../../store/useAccountStore';

const { width } = Dimensions.get('window');

export default function WalletScreen() {
    const router = useRouter(); // 👈 初始化路由
    const { accounts, getTotalBalance, fetchAccounts } = useAccountStore();
    const total = getTotalBalance ? getTotalBalance() : 0;

    // 每次进入页面刷新数据
    useEffect(() => {
        fetchAccounts();
    }, []);

    return (
        <View style={{ flex: 1, backgroundColor: '#f8fafc' }}>
            <SafeAreaView edges={['top']} style={{ flex: 1 }}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>我的钱包</Text>
                    <TouchableOpacity
                        style={styles.addBtn}
                        onPress={() => router.push('/(modals)/add-account')} // 👈 加上点击事件
                    >
                        <Plus size={24} color="#0f172a" />
                    </TouchableOpacity>
                </View>

                <ScrollView contentContainerStyle={{ padding: 20 }}>
                    {/* 总资产卡片 */}
                    <View style={styles.totalCard}>
                        <Text style={styles.totalLabel}>净资产</Text>
                        <Text style={styles.totalValue}>¥ {total.toFixed(2)}</Text>
                        <View style={styles.cardChip}>
                            <View style={styles.chipInner} />
                        </View>
                        <Text style={styles.cardNumber}>**** **** **** 8888</Text>
                    </View>

                    <Text style={styles.sectionTitle}>账户列表</Text>

                    {/* 账户列表 */}
                    {accounts.map((acc, index) => (
                        <View key={index} style={styles.accountItem}>
                            <View style={styles.accIconBox}>
                                <Wallet size={24} color="#6366f1" />
                            </View>
                            <View style={{ flex: 1, marginLeft: 15 }}>
                                <Text style={styles.accName}>{acc.name}</Text>
                                <Text style={styles.accType}>储蓄账户</Text>
                            </View>
                            <Text style={styles.accBalance}>¥ {Number(acc.balance).toFixed(2)}</Text>
                        </View>
                    ))}

                    {/* 添加新账户按钮 */}
                    <TouchableOpacity
                        style={styles.addNew}
                        onPress={() => router.push('/(modals)/add-account')} // 👈 加上点击事件
                    >
                        <Plus size={20} color="#94a3b8" />
                        <Text style={{ color: '#94a3b8', marginLeft: 8 }}>添加新账户</Text>
                    </TouchableOpacity>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 10, marginBottom: 10 },
    title: { fontSize: 28, fontWeight: 'bold', color: '#0f172a' },
    addBtn: { width: 40, height: 40, backgroundColor: 'white', borderRadius: 20, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5 },
    totalCard: { width: '100%', height: 200, backgroundColor: '#0f172a', borderRadius: 24, padding: 24, marginBottom: 30, shadowColor: '#0f172a', shadowOpacity: 0.3, shadowRadius: 10, elevation: 8 },
    totalLabel: { color: '#94a3b8', fontSize: 14, marginBottom: 8 },
    totalValue: { color: 'white', fontSize: 36, fontWeight: 'bold' },
    cardChip: { width: 40, height: 28, backgroundColor: '#fbbf24', borderRadius: 6, marginTop: 20, justifyContent: 'center', paddingLeft: 4 },
    chipInner: { width: 4, height: 20, backgroundColor: '#00000020', borderRadius: 2 },
    cardNumber: { color: '#64748b', marginTop: 20, letterSpacing: 2 },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#334155', marginBottom: 15 },
    accountItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 16, borderRadius: 16, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 3 },
    accIconBox: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#e0e7ff', alignItems: 'center', justifyContent: 'center' },
    accName: { fontSize: 16, fontWeight: 'bold', color: '#1e293b' },
    accType: { fontSize: 12, color: '#94a3b8' },
    accBalance: { fontSize: 16, fontWeight: 'bold', color: '#1e293b' },
    addNew: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 16, borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 16, borderStyle: 'dashed', marginTop: 10 }
});