import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calculator, TrendingUp, BookOpen, ChevronRight, PieChart, DollarSign } from 'lucide-react-native';

export default function ExploreScreen() {
  const [activeTab, setActiveTab] = useState<'tools' | 'learn'>('tools');

  // --- 计算器状态 ---
  const [principal, setPrincipal] = useState(''); // 初始本金
  const [monthly, setMonthly] = useState('');     // 每月定投
  const [rate, setRate] = useState('');           // 年利率
  const [years, setYears] = useState('');         // 年限
  const [result, setResult] = useState<number | null>(null);
  const [totalInterest, setTotalInterest] = useState<number | null>(null);

  // --- 计算逻辑 ---
  const handleCalculate = () => {
    const p = parseFloat(principal) || 0;
    const m = parseFloat(monthly) || 0;
    const r = (parseFloat(rate) || 0) / 100 / 12; // 月利率
    const n = (parseFloat(years) || 0) * 12;      // 总月数

    if (n === 0) return;

    let futureValue = 0;
    // 复利公式: FV = P * (1+r)^n + M * [((1+r)^n - 1) / r]
    if (r === 0) {
      futureValue = p + m * n;
    } else {
      futureValue = p * Math.pow(1 + r, n) + m * ((Math.pow(1 + r, n) - 1) / r);
    }

    const totalInvested = p + m * n;
    setResult(futureValue);
    setTotalInterest(futureValue - totalInvested);
    Keyboard.dismiss();
  };

  const resetCalculator = () => {
    setPrincipal('');
    setMonthly('');
    setRate('');
    setYears('');
    setResult(null);
    setTotalInterest(null);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={{ flex: 1, backgroundColor: '#f8fafc' }}>
        <SafeAreaView edges={['top']} style={{ flex: 1 }}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>发现</Text>
            <Text style={styles.subtitle}>理财工具与进阶知识</Text>
          </View>

          {/* Tab 切换 */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              onPress={() => setActiveTab('tools')}
              style={[styles.tabBtn, activeTab === 'tools' && styles.tabBtnActive]}
            >
              <Calculator size={18} color={activeTab === 'tools' ? 'white' : '#64748b'} />
              <Text style={[styles.tabText, activeTab === 'tools' && styles.tabTextActive]}>计算工具</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setActiveTab('learn')}
              style={[styles.tabBtn, activeTab === 'learn' && styles.tabBtnActive]}
            >
              <BookOpen size={18} color={activeTab === 'learn' ? 'white' : '#64748b'} />
              <Text style={[styles.tabText, activeTab === 'learn' && styles.tabTextActive]}>理财百科</Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 100 }}>

            {/* --- 工具页面：复利计算器 --- */}
            {activeTab === 'tools' ? (
              <View>
                <View style={styles.calculatorCard}>
                  <View style={styles.cardHeader}>
                    <TrendingUp size={24} color="#6366f1" />
                    <Text style={styles.cardTitle}>复利计算器</Text>
                  </View>
                  <Text style={styles.cardDesc}>计算定投复利，见证时间的力量</Text>

                  <View style={styles.inputRow}>
                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>初始本金 (¥)</Text>
                      <TextInput
                        style={styles.input}
                        placeholder="10000"
                        keyboardType="numeric"
                        value={principal}
                        onChangeText={setPrincipal}
                      />
                    </View>
                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>每月定投 (¥)</Text>
                      <TextInput
                        style={styles.input}
                        placeholder="2000"
                        keyboardType="numeric"
                        value={monthly}
                        onChangeText={setMonthly}
                      />
                    </View>
                  </View>

                  <View style={styles.inputRow}>
                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>年利率 (%)</Text>
                      <TextInput
                        style={styles.input}
                        placeholder="3.5"
                        keyboardType="numeric"
                        value={rate}
                        onChangeText={setRate}
                      />
                    </View>
                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>持有年限 (年)</Text>
                      <TextInput
                        style={styles.input}
                        placeholder="10"
                        keyboardType="numeric"
                        value={years}
                        onChangeText={setYears}
                      />
                    </View>
                  </View>

                  <View style={styles.btnRow}>
                    <TouchableOpacity onPress={resetCalculator} style={styles.resetBtn}>
                      <Text style={styles.resetText}>重置</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleCalculate} style={styles.calcBtn}>
                      <Text style={styles.calcText}>开始计算</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* 计算结果展示区 */}
                {result !== null && (
                  <View style={styles.resultCard}>
                    <Text style={styles.resultLabel}>预期总资产</Text>
                    <Text style={styles.resultValue}>¥ {result.toFixed(2)}</Text>

                    <View style={styles.divider} />

                    <View style={styles.resultRow}>
                      <Text style={styles.subLabel}>本金投入</Text>
                      <Text style={styles.subValue}>¥ {((parseFloat(principal) || 0) + (parseFloat(monthly) || 0) * 12 * (parseFloat(years) || 0)).toFixed(2)}</Text>
                    </View>
                    <View style={styles.resultRow}>
                      <Text style={styles.subLabel}>利息收益</Text>
                      <Text style={[styles.subValue, { color: '#10b981' }]}>+ ¥ {totalInterest?.toFixed(2)}</Text>
                    </View>
                  </View>
                )}
              </View>
            ) : (
              // --- 知识页面 ---
              <View>
                <Text style={styles.sectionTitle}>新手必读</Text>

                {[
                  { title: '50/30/20 法则', desc: '50% 必需开支，30% 娱乐消费，20% 储蓄投资。最经典的入门法则。', color: '#3b82f6' },
                  { title: '什么是拿铁因子？', desc: '每天省下一杯咖啡钱，30年后可能变成一笔巨款。关注生活中的隐形支出。', color: '#f59e0b' },
                  { title: '定投的奥秘', desc: '不用在意市场波动，定期定额买入，通过微笑曲线降低平均成本。', color: '#10b981' },
                  { title: '紧急备用金', desc: '建议预留 3-6 个月的生活费作为备用金，以应对失业或突发状况。', color: '#ef4444' },
                ].map((item, index) => (
                  <View key={index} style={styles.articleCard}>
                    <View style={[styles.iconBox, { backgroundColor: item.color + '20' }]}>
                      <PieChart size={24} color={item.color} />
                    </View>
                    <View style={{ flex: 1, paddingHorizontal: 15 }}>
                      <Text style={styles.articleTitle}>{item.title}</Text>
                      <Text style={styles.articleDesc}>{item.desc}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

          </ScrollView>
        </SafeAreaView>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingTop: 10, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0f172a' },
  subtitle: { fontSize: 14, color: '#64748b' },

  tabContainer: { flexDirection: 'row', paddingHorizontal: 20, marginBottom: 10 },
  tabBtn: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 25, backgroundColor: '#fff', marginRight: 15, borderWidth: 1, borderColor: '#e2e8f0' },
  tabBtnActive: { backgroundColor: '#0f172a', borderColor: '#0f172a' },
  tabText: { marginLeft: 8, fontWeight: '600', color: '#64748b' },
  tabTextActive: { color: 'white' },

  // 计算器样式
  calculatorCard: { backgroundColor: 'white', borderRadius: 24, padding: 24, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 3, marginBottom: 20 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginLeft: 10, color: '#1e293b' },
  cardDesc: { fontSize: 12, color: '#94a3b8', marginBottom: 20, marginLeft: 34 },

  inputRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  inputGroup: { width: '48%' },
  label: { fontSize: 12, fontWeight: '600', color: '#64748b', marginBottom: 8 },
  input: { backgroundColor: '#f8fafc', borderRadius: 12, padding: 12, fontSize: 16, fontWeight: 'bold', color: '#0f172a', borderWidth: 1, borderColor: '#f1f5f9' },

  btnRow: { flexDirection: 'row', marginTop: 10 },
  resetBtn: { flex: 1, padding: 16, alignItems: 'center', marginRight: 10 },
  resetText: { color: '#64748b', fontWeight: '600' },
  calcBtn: { flex: 2, backgroundColor: '#6366f1', borderRadius: 16, padding: 16, alignItems: 'center', shadowColor: '#6366f1', shadowOpacity: 0.3, shadowRadius: 8 },
  calcText: { color: 'white', fontWeight: 'bold', fontSize: 16 },

  // 结果样式
  resultCard: { backgroundColor: '#0f172a', borderRadius: 24, padding: 24, shadowColor: '#0f172a', shadowOpacity: 0.3, shadowRadius: 10, elevation: 5 },
  resultLabel: { color: '#94a3b8', fontSize: 14, marginBottom: 5 },
  resultValue: { color: 'white', fontSize: 32, fontWeight: 'bold' },
  divider: { height: 1, backgroundColor: '#334155', marginVertical: 15 },
  resultRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  subLabel: { color: '#94a3b8' },
  subValue: { color: 'white', fontWeight: 'bold' },

  // 文章样式
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#334155', marginBottom: 15 },
  articleCard: { flexDirection: 'row', backgroundColor: 'white', padding: 20, borderRadius: 20, marginBottom: 15, alignItems: 'center' },
  iconBox: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  articleTitle: { fontSize: 16, fontWeight: 'bold', color: '#1e293b', marginBottom: 4 },
  articleDesc: { fontSize: 12, color: '#64748b', lineHeight: 18 },
});