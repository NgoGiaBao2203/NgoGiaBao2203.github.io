// Skill groups, each with the projects that prove it.
const CHAIN = { en: 'coffee shop chain', vi: 'chuỗi quán cà phê' };

export const skills = [
  {
    name: { en: 'Languages', vi: 'Ngôn ngữ' },
    items: 'Java, C#, TypeScript, JavaScript, Python',
    used: { en: `The ${CHAIN.en}, E-Coffee, Map coloring`, vi: `Hệ thống ${CHAIN.vi}, E-Coffee, Tô màu bản đồ` },
  },
  {
    name: { en: 'Backend', vi: 'Backend' },
    items: 'Spring Boot, MyBatis, ASP.NET Core, Entity Framework Core',
    used: { en: `The ${CHAIN.en}, E-Coffee, Todo List, internship`, vi: `Hệ thống ${CHAIN.vi}, E-Coffee, Todo List, kỳ thực tập` },
  },
  {
    name: { en: 'Front end', vi: 'Frontend' },
    items: 'React, HTML5, CSS3, Tailwind CSS, Ant Design',
    used: { en: `The ${CHAIN.en}, Warehouse & Shipping, this site`, vi: `Hệ thống ${CHAIN.vi}, Kho & Vận chuyển, trang này` },
  },
  {
    name: { en: 'Databases', vi: 'Cơ sở dữ liệu' },
    items: 'PostgreSQL, SQL Server, MySQL',
    used: { en: `The ${CHAIN.en}, E-Coffee, Healmind`, vi: `Hệ thống ${CHAIN.vi}, E-Coffee, Healmind` },
  },
  {
    name: { en: 'Deployment', vi: 'Triển khai' },
    items: 'Docker, Docker Compose, Caddy, GitHub Actions, Azure',
    used: { en: `The ${CHAIN.en}`, vi: `Hệ thống ${CHAIN.vi}` },
  },
  {
    name: { en: 'Tools', vi: 'Công cụ' },
    items: 'Git, GitHub, SourceTree, Postman, Figma, Linux/WSL',
    used: { en: 'Daily work', vi: 'Công việc hằng ngày' },
  },
  {
    name: { en: 'AI assistants', vi: 'Trợ lý AI' },
    items: 'GitHub Copilot, Claude',
    used: { en: 'Daily work', vi: 'Công việc hằng ngày' },
  },
];
