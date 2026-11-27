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
      },
      {
        title: 'Inigo Quilez',
        url: 'https://iquilezles.org/'
      },
      {
        title: 'Easing function',
        url: 'https://easings.net/'
      },
      {
        title: 'Lusion',
        url: 'https://lusion.co/'
      }
    ]  
  },  

  {
    title: '3D Links',
    links: [
      {
        
        title: 'Cloud Strife',
        url: 'https://zeno.is-a.dev/'
      },
      {
        title: 'Wine',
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
        title: 'CodeKey',
        url: 'https://ckey.run/'
      },
      {
        title: 'Mycompiler',
        url: 'https://www.mycompiler.io/'
      },
      {
        title: 'MouseAPI',
        url: 'https://openwebui.anhuiuniversity.icu/'
      },
      {
        title: 'MouseCenter',
        url: 'https://anhuiuniversity.icu'
      },
      {
        title: 'OpenGameArt',
        url: 'https://opengameart.org/'
      }
    ]  
  },  
]