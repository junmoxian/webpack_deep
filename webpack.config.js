import HtmlWebpackPlugin from 'html-webpack-plugin';
import MyOnePlugin from './src/myOnePlugin.js';
import { VueLoaderPlugin } from 'vue-loader';
import { fileURLToPath } from 'url';
export default {
    entry: './src/index.ts',
    output: {
        path: fileURLToPath(new URL('./dist', import.meta.url)),
        filename: '[name].[contenthash].js',
        clean: true, // 清空dist目录,
         environment: {
          arrowFunction: false, // 不使用箭头函数
        },
    },
      module: {
          rules: [
            //    {
            //     test: /\.ts$/,
            //     use: 'ts-loader',
            //   },
                {
                    test: /\.(js|ts)$/,
                  use:[
                    {
                        loader: 'babel-loader',
                        },{
                            loader: './src/myLoader.js',
                        }
                  ]
                    
              },
               {
                test: /\.css$/,
                use: [
                 'vue-style-loader',
                 'css-loader'
                   ],
                exclude: /node_modules/
              },
              {
                test: /\.vue$/,
                use: 'vue-loader',
                }
             ]
      },
      plugins: [
        new HtmlWebpackPlugin({
            template: './public/index.html',
            // filename: 'index.html'
        }),
        new VueLoaderPlugin(),
          // 导入自定义的插件
        new MyOnePlugin()
    ],
     resolve: {
        extensions: ['.ts', '.js','.vue']
      },
      optimization: { // 优化
          minimize: true, // 压缩代码
        //   splitChunks: { // 代码拆分
        //     chunks: 'all',
        //   }
      }
}
