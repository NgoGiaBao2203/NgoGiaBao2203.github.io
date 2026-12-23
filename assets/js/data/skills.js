// Skill groups. `style` picks the panel look in skills.css.
export const skills = [
  {
    name: { en: 'Frontend', vi: 'Frontend' },
    text: {
      en: 'What people see and tap: web pages that look right on computers and phones.',
      vi: 'Phần người dùng nhìn thấy và bấm vào: trang web hiển thị đẹp trên cả máy tính lẫn điện thoại.',
    },
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Ant Design'],
    style: 'large skill-panel--frontend',
  },
  {
    name: { en: 'Backend', vi: 'Backend' },
    text: {
      en: 'What runs behind: accounts, permissions, orders, payments and reports.',
      vi: 'Phần xử lý phía sau: tài khoản, phân quyền, đơn hàng, thanh toán và báo cáo.',
    },
    items: ['Java', 'Spring Boot', 'C#', 'ASP.NET Core', 'MyBatis', 'Entity Framework Core'],
    style: 'large skill-panel--backend',
  },
  {
    name: { en: 'Databases', vi: 'Cơ sở dữ liệu' },
    text: { en: 'Where the information is kept.', vi: 'Nơi lưu giữ thông tin.' },
    items: ['PostgreSQL', 'SQL Server', 'MySQL'],
    style: 'small',
  },
  {
    name: { en: 'Going online', vi: 'Đưa lên mạng' },
    text: { en: 'Making the product available to everyone.', vi: 'Để mọi người truy cập và sử dụng được.' },
    items: ['Docker', 'GitHub Actions', 'Azure', 'Linux'],
    style: 'small',
  },
  {
    name: { en: 'Design and teamwork', vi: 'Thiết kế và làm việc nhóm' },
    text: { en: 'Drawing screens and sharing work.', vi: 'Vẽ giao diện và chia sẻ công việc.' },
    items: ['Figma', 'Git', 'GitHub', 'Postman', 'Claude', 'GitHub Copilot'],
    style: 'small',
  },
];
