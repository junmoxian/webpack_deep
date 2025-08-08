// 我的第一个webpack plugin
//   1. webpack加载webpack.config.js中所有配置，此时就会new MyOnePlugin(), 执行插件的constructor
//   2. webpack创建compiler对象
//   3. 遍历所有plugins中插件，调用插件的apply方法
//   4. 执行剩下编译流程（触发各个hooks事件）
export default class MyOnePlugin {
     constructor() {
      console.log("MyOnePlugin constructor()");
  }
    apply(compiler) {
        // console.log(compiler,'compiler');
        
        console.log('MyOnePlugin 启动 ~~')
           // compile hook 是 SyncHook, 也就是同步钩子, 只能用tap注册
       compiler.hooks.compile.tap("MyOnePlugin", (compilationParams) => {
      console.log("编译器，编译~~");
       });
        
         // 使用tapAsync、tapPromise注册，进行异步操作会等异步操作做完再继续往下执行
    compiler.hooks.make.tapAsync("MyOnePlugin", (compilation, callback) => {
        setTimeout(() => {
        console.log("compiler.异步等待~~");
        // 必须调用
        callback();
        }, 1000);
           
    compiler.hooks.make.tapPromise("MyOnePlugin", (compilation) => {
       console.log("compiler.make() 返回promise");
      // 必须返回promise
       return new Promise((resolve) => {
        resolve();
       });
      });
                     // emit 是异步串行钩子，特点就是异步任务顺序执行
    compiler.hooks.emit.tapAsync("MyOnePlugin", (compilation, callback) => {
      setTimeout(() => {
        console.log("compiler.emit() 异步任务顺序执行");
        callback();
      }, 3000);
    });
    compiler.hooks.emit.tapAsync("MyOnePlugin", (compilation, callback) => {
      setTimeout(() => {
        console.log("compiler.emit() 222");
        callback();
      }, 2000);
    });

    compiler.hooks.emit.tapAsync("MyOnePlugin", (compilation, callback) => {
      setTimeout(() => {
        console.log("compiler.emit() 333");
        callback();
      }, 1000);
    });
    })
    }
}
