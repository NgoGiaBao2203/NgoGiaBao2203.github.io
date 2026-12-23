// Project content, written for readers who do not code.
const GITHUB = 'https://github.com/NgoGiaBao2203';

// The main project gets its own section; every other project is one line in the list below.
export const mainProject = {
  title: { en: 'Coffee Shop Chain', vi: 'Coffee Shop Chain' },
  text: {
    en: 'One website where the owner runs every coffee shop: menu, tables, orders, bills, staff and revenue. I designed it, built it and put it online by myself.',
    vi: 'Một trang web giúp chủ quán quản lý cả chuỗi quán cà phê: thực đơn, bàn, gọi món, hóa đơn, nhân viên và doanh thu. Tôi tự thiết kế, tự lập trình và tự đưa lên mạng.',
  },
  meta: { en: 'Solo project, 07/2026 – 12/2026', vi: 'Dự án cá nhân, 07/2026 – 12/2026' },
  screens: [
    {
      name: 'chain-forecasts',
      title: { en: 'Know what next month may bring', vi: 'Biết trước tháng sau bán được bao nhiêu' },
      text: {
        en: 'The owner sees what each month earned and a forecast for the next three, for the whole chain or for a single drink.',
        vi: 'Chủ quán xem doanh thu từng tháng và dự báo ba tháng tới, cho cả chuỗi hoặc cho từng món.',
      },
    },
    {
      name: 'chain-tables',
      title: { en: 'See every table at a glance', vi: 'Nhìn là biết bàn nào còn trống' },
      text: {
        en: 'Green is free, red is taken, yellow is reserved. A table frees itself once its bill is paid.',
        vi: 'Xanh là trống, đỏ là có khách, vàng là đã đặt trước. Thanh toán xong, bàn tự chuyển về trống.',
      },
    },
    {
      name: 'chain-invoices',
      title: { en: 'No bill gets lost', vi: 'Không sót một hóa đơn nào' },
      text: {
        en: 'Who made it, for which table, paid or not. Once a bill is paid or cancelled, nobody can change it.',
        vi: 'Ai tạo, bàn nào, đã thanh toán hay chưa. Hóa đơn đã thanh toán hoặc đã hủy thì không ai sửa được nữa.',
      },
    },
  ],
  phone: {
    title: { en: 'Made for the phone too', vi: 'Dùng tốt cả trên điện thoại' },
    text: {
      en: 'Staff take orders at the table. The owner checks the shops from anywhere.',
      vi: 'Nhân viên gọi món ngay tại bàn. Chủ quán theo dõi các quán từ bất cứ đâu.',
    },
  },
  points: [
    {
      title: { en: 'Owner', vi: 'Chủ quán' },
      text: {
        en: 'Sees every branch, its revenue, its staff and the forecast.',
        vi: 'Xem mọi chi nhánh, doanh thu, nhân viên và dự báo.',
      },
    },
    {
      title: { en: 'Manager', vi: 'Quản lý' },
      text: {
        en: 'Runs one branch: menu, tables, staff and daily revenue.',
        vi: 'Điều hành một chi nhánh: thực đơn, bàn, nhân viên và doanh thu.',
      },
    },
    {
      title: { en: 'Staff', vi: 'Nhân viên' },
      text: {
        en: 'Take orders, collect payment and look after the tables.',
        vi: 'Gọi món, thu tiền và theo dõi bàn.',
      },
    },
  ],
  stack: 'React, TypeScript, Java Spring Boot, PostgreSQL, Docker, Azure',
  links: [
    { label: { en: 'Frontend code', vi: 'Mã nguồn frontend' }, url: `${GITHUB}/coffee-shop-fe/tree/develop` },
    { label: { en: 'Backend code', vi: 'Mã nguồn backend' }, url: `${GITHUB}/coffee-shop-be/tree/develop` },
  ],
};

export const otherProjects = [
  {
    title: { en: 'E-Coffee', vi: 'E-Coffee' },
    text: {
      en: 'Orders, menu, accounts and revenue for a single coffee shop.',
      vi: 'Đơn hàng, thực đơn, tài khoản và doanh thu cho một quán cà phê.',
    },
    meta: 'ASP.NET Core, 03/2026',
    url: `${GITHUB}/coffee_shop_management_system`,
  },
  {
    title: { en: 'Coffee sales forecast', vi: 'Dự báo doanh số quán cà phê' },
    text: {
      en: 'A research report on predicting drink sales from 149,116 sales records.',
      vi: 'Báo cáo nghiên cứu dự báo doanh số từng món từ 149.116 bản ghi bán hàng.',
    },
    meta: 'ARIMA, XGBoost, 10/2026',
  },
  {
    title: { en: 'Campus Event Manager', vi: 'Quản lý sự kiện trong trường' },
    text: {
      en: 'University events, who signed up and who attended.',
      vi: 'Sự kiện của trường, ai đã đăng ký và ai đã tham gia.',
    },
    meta: 'Java Swing, 11/2026',
  },
  {
    title: { en: 'Subscription Reminder', vi: 'Nhắc gia hạn dịch vụ' },
    text: {
      en: 'Reminds you before a monthly service renews.',
      vi: 'Nhắc bạn trước khi các gói dịch vụ định kỳ đến hạn.',
    },
    meta: 'Python, 10/2026',
  },
  {
    title: { en: 'Healmind', vi: 'Healmind' },
    text: { en: 'A website about mental health.', vi: 'Trang web về sức khỏe tinh thần.' },
    meta: 'ASP.NET Core, 05/2026',
  },
  {
    title: { en: 'Todo List', vi: 'Todo List' },
    text: {
      en: 'A Windows app for sorting daily tasks into groups.',
      vi: 'Ứng dụng Windows giúp sắp xếp công việc hằng ngày theo nhóm.',
    },
    meta: 'C#, 12/2025',
    url: `${GITHUB}/WinForms_Todo-List`,
  },
];
