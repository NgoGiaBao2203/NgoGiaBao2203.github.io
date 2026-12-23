// Skill groups. `large` marks the two halves of full-stack.
export const skills = [
  {
    name: { en: 'Frontend', vi: 'Frontend' },
    text: {
      en: 'What you see and tap when you open a website, on a computer or a phone.',
      vi: 'Phần bạn thấy và bấm khi mở một trang web, trên máy tính hay điện thoại.',
    },
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Ant Design'],
    large: true,
  },
  {
    name: { en: 'Backend', vi: 'Backend' },
    text: {
      en: 'The part that runs behind: login, permissions, orders, payment, reports.',
      vi: 'Phần chạy phía sau: đăng nhập, phân quyền, đơn hàng, thanh toán, báo cáo.',
    },
    items: ['Java', 'Spring Boot', 'C#', 'ASP.NET Core', 'MyBatis', 'Entity Framework Core'],
    large: true,
  },
  {
    name: { en: 'Databases', vi: 'Cơ sở dữ liệu' },
    text: { en: 'Where the data is stored.', vi: 'Nơi lưu dữ liệu.' },
    items: ['PostgreSQL', 'SQL Server', 'MySQL'],
  },
  {
    name: { en: 'Deployment', vi: 'Triển khai' },
    text: {
      en: 'Putting the site online and keeping it updated.',
      vi: 'Đưa trang web lên mạng và cập nhật phiên bản mới.',
    },
    items: ['Docker', 'GitHub Actions', 'Azure', 'Linux'],
  },
  {
    name: { en: 'Tools', vi: 'Công cụ' },
    text: { en: 'What I use every day.', vi: 'Những thứ tôi dùng hằng ngày.' },
    items: ['Figma', 'Git', 'GitHub', 'Postman', 'Claude', 'GitHub Copilot'],
  },
];
