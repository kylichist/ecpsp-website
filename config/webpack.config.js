const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");

module.exports = {
    mode: "production",
    entry: path.resolve(__dirname, "../src/index.jsx"),
    output: {
        path: path.resolve(__dirname, "../build"),
        filename: "bundle.[contenthash].js",
        clean: true,
        publicPath: "/"
    },
    resolve: {
        extensions: [".js", ".jsx"]
    },
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                    options: {
                        presets: [
                            "@babel/preset-env",
                            ["@babel/preset-react", {development: false}]
                        ],
                    }
                }
            },
            {
                test: /\.css$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    "css-loader",
                    {
                        loader: "postcss-loader",
                        options: {
                            postcssOptions: {
                                config: path.resolve(__dirname, "./postcss.config.js")
                            }
                        }
                    }
                ]
            },
            {
                test: /\.woff2$/,
                type: "asset/resource",
                generator: {
                    filename: "assets/fonts/[name][hash][ext]"
                }
            }
        ]
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, "../public/index.html"),
            favicon: path.resolve(__dirname, "../public/favicon.ico")
        }),
        new MiniCssExtractPlugin({
            filename: "[name].[contenthash].css"
        }),
        new CopyWebpackPlugin({
            patterns: [
                ...["inter", "noto-sans", "stix-two-text"].map(font => ({
                    from: require.resolve(`@fontsource-variable/${font}/LICENSE`),
                    to: `assets/fonts/${font}-LICENSE.txt`
                })),
                {
                    from: path.resolve(__dirname, "../public"),
                    globOptions: {
                        ignore: ["**/index.html", "**/favicon.ico"]
                    }
                }
            ]
        })
    ],
    optimization: {
        splitChunks: {
            chunks: "all"
        },
        runtimeChunk: "single"
    }
};
