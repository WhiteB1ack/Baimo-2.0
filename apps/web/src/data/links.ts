export interface LinkItem {
  title: string
  url: string
  desc?: string
}

export interface LinkGroup {
  title: string
  links: LinkItem[]
}

export const links: LinkGroup[] = [
  {
    title: 'Friends Links',
    links: [
      {
        title: 'Serral828',
        url: 'https://serral828.github.io/',
        desc: '记录技术与生活。'
      },
      {
        title: '一行栗子',
        url: 'https://yihanglizi.cn',
        desc: 'AI 时代的全栈开发工程师'
      },
      {
        title: "shixigege's Blog",
        url: 'https://shixigege.github.io/my-blog/',
        desc: '计算机专业学生,技术 / 随想 / 日常'
      },
      {
        "title": "chagumu's blog",
        "url": "https://chagumu.site/",
        "desc": "总是学习，总在进步"
      }
    ]
  },
  {
    title: 'Shader Links',
    links: [
      { title: 'The book of Shader', url: 'https://thebookofshaders.com/' },
      { title: 'Shadertoy', url: 'https://www.shadertoy.com/' },
      { title: 'Golan Levin', url: 'http://www.flong.com/archive/index.html' },
      { title: 'patriciogonzalezvivo', url: 'https://patriciogonzalezvivo.com/' },
      { title: 'Inigo Quilez', url: 'https://iquilezles.org/' },
      { title: 'Easing function', url: 'https://easings.net/' },
      { title: 'Lusion', url: 'https://lusion.co/' }
    ]
  },
  {
    title: '3D Links',
    links: [
      { title: 'Cloud Strife', url: 'https://zeno.is-a.dev/' },
      { title: 'Wine', url: 'https://santionispirits.com' },
      { title: 'Models Download', url: 'https://models.spriters-resource.com/' }
    ]
  },
  {
    title: 'Useful Links',
    links: [
      { title: 'CodeKey', url: 'https://ckey.run/' },
      { title: 'Mycompiler', url: 'https://www.mycompiler.io/' },
      { title: 'MouseAPI', url: 'https://openwebui.anhuiuniversity.icu/' },
      { title: 'MouseCenter', url: 'https://anhuiuniversity.icu' },
      { title: 'OpenGameArt', url: 'https://opengameart.org/' }
    ]
  }
]