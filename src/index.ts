import { createApp } from 'vue'
import App from './app.vue'

const app = createApp(App)
app.mount('#app')

interface User{
  name: string
  age: number
}

const user: User = {
  name: '张三',
  age: 18
}

console.log(user)
