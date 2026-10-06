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
    title: 'Good Links',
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
      }
    ]  
  },  

  {
    title: 'Useful Links',
    links: [
      {
        title: 'CodeKey Run',
        url: 'https://ckey.run/'
      },
      {
        title: 'Tool B',
        url: 'https://example.com'
      }
    ]  
  },  
]