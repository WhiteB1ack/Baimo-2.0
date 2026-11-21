export interface LinkItem {
  title: string,
  url: string
}

export interface LinkGroup {
  title: string,
  links: LinkItem[]
}

export const links: LinkGroup[] = [
  {
    title: 'Friends Links',
    links: [
      {
        title: 'Friend A',
        url: 'https://example.com'
      },
      {
        title: 'Friend B',
        url: 'https://example.com'
      }
    ]  
  },

  {
    title: 'Shader Links',
    links: [
      {
        title: 'The book of Shader',
        url: 'https://thebookofshaders.com/'
      },
      {
        title: 'Shadertoy',
        url: 'https://www.shadertoy.com/'
      },
      {
        title: 'Golan Levin',
        url: 'http://www.flong.com/archive/index.html'
      },
      {
        title: 'patriciogonzalezvivo',
        url: 'https://patriciogonzalezvivo.com/'
      }
    ]  
  },  

  {
    title: '3D Links',
    links: [
      {
        
        title: '克劳德',
        url: 'https://zeno.is-a.dev/'
      },
      {
        title: '酒宴',
        url: 'santionispirits.com'
      },
      {
        title: 'Models Download',
        url: 'https://models.spriters-resource.com/'
      }
    ]
  },
  {
    title: 'Useful Links',
    links: [
      {
        title: '软件破解',
        url: 'https://ckey.run/'
      },
      {
        title: '在线编译平台',
        url: 'https://www.mycompiler.io/'
      }
    ]  
  },  
]