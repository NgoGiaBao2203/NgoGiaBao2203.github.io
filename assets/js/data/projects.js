// Project content, written for readers who do not code.
// To add a project, add an object here; the page needs no other change.
const GITHUB = 'https://github.com/NgoGiaBao2203';

export const featuredProject = {
  title: { en: 'Hoa Yên Coffee, running a chain of coffee shops', vi: 'Hoa Yên Coffee, quản lý chuỗi quán cà phê' },
  text: {
    en: 'One website where the owner runs every branch: menu, tables, orders, bills, staff and revenue. I designed it, built it and put it online by myself.',
    vi: 'Một trang web giúp chủ quán quản lý mọi chi nhánh: thực đơn, bàn, gọi món, hóa đơn, nhân viên và doanh thu. Tôi tự thiết kế, tự lập trình và tự đưa lên mạng.',
  },
  meta: { en: 'Solo project, 07/2026 – 12/2026', vi: 'Dự án cá nhân, 07/2026 – 12/2026' },
  screens: [
    {
      name: 'chain-forecasts',
      label: { en: 'Revenue forecast', vi: 'Dự báo doanh thu' },
      text: {
        en: 'The owner sees how much each month earned and what the next three months may bring.',
        vi: 'Chủ quán xem mỗi tháng thu được bao nhiêu và ba tháng tới có thể đạt bao nhiêu.',
      },
    },
    {
      name: 'chain-tables',
      label: { en: 'Tables', vi: 'Sơ đồ bàn' },
      text: {
        en: 'Staff know at a glance which table is free, taken or reserved.',
        vi: 'Nhân viên nhìn là biết bàn nào trống, bàn nào có khách, bàn nào đã đặt trước.',
      },
    },
    {
      name: 'chain-invoices',
      label: { en: 'Bills', vi: 'Hóa đơn' },
      text: {
        en: 'Every bill in one list: who made it, for which table, and whether it is paid.',
        vi: 'Mọi hóa đơn nằm trong một danh sách: ai tạo, bàn nào và đã thanh toán hay chưa.',
      },
    },
  ],
  points: [
    {
      title: { en: 'Fewer mistakes at the counter', vi: 'Bớt nhầm lẫn khi thu tiền' },
      text: {
        en: 'A paid or cancelled bill is locked, and nobody can change it afterwards.',
        vi: 'Hóa đơn đã thanh toán hoặc đã hủy sẽ được khóa lại, không ai sửa được nữa.',
      },
    },
    {
      title: { en: 'Everyone sees only their part', vi: 'Mỗi người thấy đúng phần của mình' },
      text: {
        en: 'Owner, manager and staff each have their own permissions, branch by branch.',
        vi: 'Chủ quán, quản lý và nhân viên có quyền riêng, tách theo từng chi nhánh.',
      },
    },
    {
      title: { en: 'Works on a phone too', vi: 'Dùng được cả trên điện thoại' },
      text: {
        en: 'Staff can take orders at the table, the owner can check revenue anywhere.',
        vi: 'Nhân viên gọi món ngay tại bàn, chủ quán xem doanh thu ở bất cứ đâu.',
      },
    },
  ],
  tags: ['React', 'TypeScript', 'Java Spring Boot', 'PostgreSQL', 'Docker', 'Azure'],
  links: [
    { label: { en: 'Frontend code', vi: 'Mã nguồn frontend' }, url: `${GITHUB}/coffee-shop-fe/tree/develop` },
    { label: { en: 'Backend code', vi: 'Mã nguồn backend' }, url: `${GITHUB}/coffee-shop-be/tree/develop` },
  ],
};

export const projects = [
  {
    title: { en: 'E-Coffee, for a single coffee shop', vi: 'E-Coffee, cho một quán cà phê' },
    text: {
      en: 'Takes orders, manages the menu and staff accounts, and reports what the shop earned.',
      vi: 'Nhận đơn, quản lý thực đơn và tài khoản nhân viên, báo cáo doanh thu của quán.',
    },
    meta: { en: 'Solo project, 01/2026 – 03/2026', vi: 'Dự án cá nhân, 01/2026 – 03/2026' },
    tags: ['ASP.NET Core', 'SQL Server', 'Bootstrap'],
    links: [{ label: { en: 'See the code', vi: 'Xem mã nguồn' }, url: `${GITHUB}/coffee_shop_management_system` }],
    image: {
      name: 'e-coffee',
      widths: [700, 1370],
      width: 1370,
      height: 911,
      alt: { en: 'Home screen of E-Coffee', vi: 'Màn hình chính của E-Coffee' },
    },
  },
  {
    title: { en: 'Warehouse & Shipping', vi: 'Quản lý kho và vận chuyển' },
    text: {
      en: 'Helps an online shop follow its stock, orders and deliveries. I drew the screens in Figma and built the interface.',
      vi: 'Giúp cửa hàng bán online theo dõi tồn kho, đơn hàng và giao hàng. Tôi vẽ giao diện trên Figma và lập trình phần giao diện.',
    },
    meta: { en: 'Team project, 04/2026 – 06/2026', vi: 'Dự án nhóm, 04/2026 – 06/2026' },
    tags: ['Figma', 'Next.js'],
    links: [],
    image: {
      name: 'warehouse',
      widths: [1068],
      width: 1068,
      height: 710,
      alt: { en: 'Dashboard of the warehouse system', vi: 'Trang tổng quan của hệ thống kho' },
    },
  },
];

export const moreProjects = [
  {
    title: { en: 'Coffee shop sales forecast', vi: 'Dự báo doanh số quán cà phê' },
    text: {
      en: 'A research report that predicts which drinks will sell, from 149,116 sales records.',
      vi: 'Báo cáo nghiên cứu dự báo doanh số từng món, dựa trên 149.116 bản ghi bán hàng.',
    },
    meta: 'ARIMA, XGBoost, 09/2026 – 10/2026',
  },
  {
    title: { en: 'Campus Event Manager', vi: 'Quản lý sự kiện trong trường' },
    text: {
      en: 'Keeps the list of university events, who signed up and who attended.',
      vi: 'Quản lý các sự kiện của trường, ai đã đăng ký và ai đã tham gia.',
    },
    meta: 'Java Swing, PostgreSQL, 11/2026',
  },
  {
    title: { en: 'Subscription Reminder', vi: 'Nhắc gia hạn dịch vụ' },
    text: {
      en: 'Reminds you before a monthly service renews.',
      vi: 'Nhắc bạn trước khi các gói dịch vụ định kỳ đến hạn.',
    },
    meta: 'Python, PostgreSQL, 09/2026 – 10/2026',
  },
  {
    title: { en: 'Healmind', vi: 'Healmind' },
    text: { en: 'A website about mental health.', vi: 'Trang web về sức khỏe tinh thần.' },
    meta: 'ASP.NET Core, MySQL, 05/2026',
  },
  {
    title: { en: 'Todo List', vi: 'Todo List' },
    text: {
      en: 'A Windows app for sorting daily tasks into groups.',
      vi: 'Ứng dụng Windows giúp sắp xếp công việc hằng ngày theo nhóm.',
    },
    meta: 'C#, SQL Server, 11/2025 – 12/2025',
    url: `${GITHUB}/WinForms_Todo-List`,
  },
];
