import skillLineImage from '../assets/skill-line.svg';

export const profile = {
  name: 'Eng/Abdelrhman Elsayed',
  role: 'I am a Web Developer',
  focusAreas: ['Technology Engineer', 'Web Developer', 'Software Engineer', 'IoT & Arduino', 'Hardware Enthusiast'],
  intro: 'A developer driven by curiosity, creativity, and innovation. Exploring Web Development, AI, and IoT to turn ambitious ideas into reality.',
  skillGroups: [
    { name: 'Programming Languages', skills: [['JavaScript', 'JS'], ['C++', 'C++'], ['Python', 'Py'], ['Java', 'Java'], ['C', 'C']] },
    { name: 'Web Development', skills: [['HTML', '<>'], ['CSS', '#'], ['React', '⚛']] },
    { name: 'IoT & Embedded Systems', skills: [['IoT', 'IoT'], ['Arduino', 'A'], ['ESP32', 'ESP'], ['Raspberry Pi', 'Pi']] },
    { name: 'Tools & Technologies', skills: [['GitHub', 'GH'], ['VS Code', 'VS']] }
  ],
  projects: [
    {
      name: 'Skill Line',
      description: 'An interactive web project featuring a pull-cord lamp experience and a login screen.',
      tags: ['HTML', 'CSS', 'JavaScript', 'React'],
      url: 'https://abdobetza.github.io/skill-line-/',
      image: skillLineImage
    }
  ],
  socials: [
    {name:'TikTok', url:'https://www.tiktok.com/@abdobetza?_r=1&_t=ZS-9CREqUFCfiO'},
    {name:'Instagram', url:'https://www.instagram.com/abdo_betza?fqnt=MXNiYjk0NTR6dDMxdg%3D%3D&utm_source=qr'},
    {name:'WhatsApp', url:'https://wa.me/201210596912?s=p'}
  ]
};
