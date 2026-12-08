const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

// Имя репозитория GitHub Pages (base path).
// Замените, если репозиторий называется иначе.
const BASE_PATH = '/team-mini-project-lab/';

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';

  return {
    entry: path.resolve(__dirname, 'src/main.js'),
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isProduction ? 'js/[name].[contenthash:8].js' : 'js/[name].js',
      assetModuleFilename: 'assets/[name].[contenthash:8][ext]',
      publicPath: isProduction ? BASE_PATH : '/',
      clean: true,
    },
    module: {
      rules: [
        // SCSS → CSS. В dev-режиме стили инжектятся в JS (style-loader),
        // в production выносятся в отдельный файл (MiniCssExtractPlugin).
        {
          test: /\.scss$/i,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader',
            'sass-loader',
          ],
        },
        // Транспиляция JS.
        {
          test: /\.js$/i,
          exclude: /node_modules/,
          use: 'babel-loader',
        },
        // Изображения.
        {
          test: /\.(png|jpe?g|gif|svg|webp|avif|ico)$/i,
          type: 'asset/resource',
        },
        // Шрифты.
        {
          test: /\.(woff2?|eot|ttf|otf)$/i,
          type: 'asset/resource',
        },
      ],
    },
    plugins: [
      // Генерирует index.html и сам подключает собранные CSS и JS.
      new HtmlWebpackPlugin({
        template: path.resolve(__dirname, 'index.html'),
      }),
      // Выносит CSS в отдельный файл при production-сборке.
      new MiniCssExtractPlugin({
        filename: 'css/[name].[contenthash:8].css',
      }),
      // Копирует статику из assets/ в dist/assets/.
      new CopyWebpackPlugin({
        patterns: [
          {
            from: path.resolve(__dirname, 'assets'),
            to: 'assets',
            noErrorOnMissing: true,
          },
        ],
      }),
    ],
    devServer: {
      static: false,
      port: 3000,
      open: true,
      hot: true,
      historyApiFallback: true,
    },
    devtool: isProduction ? false : 'source-map',
    performance: { hints: false },
  };
};
