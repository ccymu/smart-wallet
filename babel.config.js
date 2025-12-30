module.exports = function (api) {
    api.cache(true);
    return {
        presets: [
            ["babel-preset-expo", { jsxImportSource: "nativewind" }],
            "nativewind/babel", // <--- 关键修改：移到了 presets 数组里
        ],
        plugins: [
            [
                "module-resolver",
                {
                    alias: {
                        "react-native-linear-gradient": "expo-linear-gradient",
                    },
                },
            ],
            "react-native-reanimated/plugin",
        ],
    };
};