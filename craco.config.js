/**
 * 基于webpack配置一般不要轻易改动容易出错项目跑步起不来
 * craco:create-react-app config react-app的配置文件 
 * craco: create-react-app config利用这个工具可以修改react-app的配置减少出错率
 * 修改后会与webpack进行合并
 * 
 */

//配置craco-less
const Cracoless = require('craco-less');

const path = require('path')
//拿到dir 把当前目录__dirname，与dir进行拼接 并返回
// 定义一个resolve函数，用于解析路径
const resolve = (dir) => path.resolve(__dirname, dir)

module.exports = {
    // 自定义webpack配置 使用@去进行路径找寻 更快速 定义别名 使用@/快速找到文件夹
    // 并需要在pack.json中更改启动脚本 为craco ...
    webpack: {
        alias: {
            '@': resolve('src')
        },
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
        //反向代理
        devServer: {
            proxy: {
                '/api': {
                    target: 'http://localhost:3000',
                    changeOrigin: true,
                    pathRewrite: {
                        '^/api': ''
                    }
                }
            }
        }
    },
    // 配置插件
    plugins: [
        {plugin: Cracoless}
    ]
}