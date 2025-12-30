import AsyncStorage from '@react-native-async-storage/async-storage';

// ---------------------------------------------------------
// 本地模拟服务 (Demo Mode)
// 彻底解决 "Network request failed"，保证演示时数据能保存
// ---------------------------------------------------------

const STORAGE_KEY_TRANSACTIONS = 'demo_transactions';
const STORAGE_KEY_ACCOUNTS = 'demo_accounts';

// 模拟延迟，让体验更真实
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const supabase = {
    from: (table: string) => {
        return {
            // 1. 查询数据
            select: () => {
                return {
                    order: async () => {
                        await delay(300);
                        try {
                            const key = table === 'transactions' ? STORAGE_KEY_TRANSACTIONS : STORAGE_KEY_ACCOUNTS;
                            const json = await AsyncStorage.getItem(key);
                            const data = json ? JSON.parse(json) : [];
                            console.log(`[DemoDB] 读取 ${table}:`, data.length, '条记录');
                            return { data, error: null };
                        } catch (e) {
                            return { data: [], error: e };
                        }
                    }
                };
            },

            // 2. 插入数据
            insert: async (rows: any[]) => {
                await delay(500);
                try {
                    const key = table === 'transactions' ? STORAGE_KEY_TRANSACTIONS : STORAGE_KEY_ACCOUNTS;
                    const json = await AsyncStorage.getItem(key);
                    const currentData = json ? JSON.parse(json) : [];

                    // 给新数据加上 ID
                    const newRows = rows.map(r => ({ ...r, id: Date.now() + Math.random() }));
                    const updatedData = [...newRows, ...currentData]; // 新数据在通过前

                    await AsyncStorage.setItem(key, JSON.stringify(updatedData));
                    console.log(`[DemoDB] 写入 ${table} 成功`);
                    return { data: newRows, error: null };
                } catch (e) {
                    return { data: null, error: e };
                }
            }
        };
    }
};

// 兼容导出
export const insforge = supabase;