module.exports = {
  // 基本配置
  semi: true, // 语句结尾使用分号
  trailingComma: 'all', // 多行结构末尾添加逗号
  singleQuote: true, // 使用单引号
  printWidth: 100, // 每行最大字符数
  tabWidth: 2, // 缩进宽度
  useTabs: false, // 使用空格代替制表符
  bracketSpacing: true, // 对象大括号内保留空格
  arrowParens: 'always', // 箭头函数参数始终使用括号
  endOfLine: 'lf', // 行尾使用LF

  // Vue 特定配置
  vueIndentScriptAndStyle: true, // Vue文件中脚本和样式标签缩进
  htmlWhitespaceSensitivity: 'css', // HTML空白敏感性
  jsxSingleQuote: true, // JSX中使用单引号
  jsxBracketSameLine: false, // JSX闭合标签换行

  // 其他配置
  proseWrap: 'preserve', // Markdown文本折行方式
  quoteProps: 'as-needed', // 对象属性引号使用规则
  embeddedLanguageFormatting: 'auto' // 嵌入式语言格式化
};