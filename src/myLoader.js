export default function(source) {
    //编译替换
    const map = {
        apple: '🍎',
        pear: '🍐',
    }
    let translatedSource = source
    Object.entries(map).forEach(([key, value]) => {
        translatedSource = translatedSource.replace(new RegExp(`:${key}:`, 'g'), value)
    })
    return translatedSource
}
