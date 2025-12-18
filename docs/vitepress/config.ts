import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Antd Pro Vue3',
  description: 'Vue3 Component Library based on antd-pro design',
  base: '/antd-pro-vue3/',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Components', link: '/components/' },
      { text: 'Schema Form', link: '/components/schema-form/' },
      { text: 'GitHub', link: 'https://github.com' }
    ],
    sidebar: {
      '/components/': [
        {
          text: 'Components',
          items: [
            { text: 'Schema Form', link: '/components/schema-form/' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com' }
    ]
  },
  markdown: {
    config: (md) => {
      // 可以添加自定义的markdown插件
    }
  },
  vite: {
    resolve: {
      alias: {
        '@antd-pro-vue3/form': '/Users/weibo/Desktop/coding/antd-pro-vue3/packages/form/src'
      }
    }
  }
});