// Project content. To add a project, add an object here; the page needs no other change.
const GITHUB = 'https://github.com/NgoGiaBao2203';

export const featuredProject = {
  title: { en: 'Coffee shop chain management', vi: 'Hệ thống quản lý chuỗi quán cà phê' },
  text: {
    en: 'A web system that runs several coffee shop branches from one place: menu, tables, orders, invoices, staff and revenue. I designed, built and deployed the whole thing.',
    vi: 'Hệ thống web quản lý nhiều chi nhánh quán cà phê tại một nơi: thực đơn, bàn, gọi món, hóa đơn, nhân viên và doanh thu. Tôi tự thiết kế, lập trình và triển khai toàn bộ.',
  },
  links: [
    { label: { en: 'Backend code', vi: 'Code backend' }, url: `${GITHUB}/coffee-shop-be/tree/develop` },
    { label: { en: 'Front-end code', vi: 'Code frontend' }, url: `${GITHUB}/coffee-shop-fe/tree/develop` },
  ],
  time: '07/2026 – 12/2026',
  role: { en: 'Solo: backend, front end and deployment', vi: 'Làm một mình: backend, frontend và triển khai' },
  stack: 'Java 21, Spring Boot, MyBatis, PostgreSQL, Flyway, React, TypeScript, Ant Design, Tailwind CSS, Docker, Azure',
  size: {
    en: '46 API endpoints, more than 1,000 tests, 10 database migrations',
    vi: '46 API, hơn 1.000 test, 10 bản migration cơ sở dữ liệu',
  },
  caption: { en: 'Real interface, sample data.', vi: 'Giao diện thật, dữ liệu mẫu.' },
  images: [
    {
      name: 'chain-forecast',
      width: 1600,
      height: 1000,
      alt: {
        en: 'Revenue forecast page: a line chart of monthly revenue with three forecast months',
        vi: 'Trang dự báo doanh thu: biểu đồ doanh thu theo tháng kèm ba tháng dự báo',
      },
    },
    {
      name: 'chain-tables',
      width: 1600,
      height: 900,
      alt: {
        en: 'Table page: ten tables marked free, occupied or reserved',
        vi: 'Trang quản lý bàn: mười bàn với trạng thái trống, có khách hoặc đặt trước',
      },
    },
  ],
  points: [
    {
      title: { en: 'Invoices and tables stay in step', vi: 'Hóa đơn và bàn luôn khớp nhau' },
      text: {
        en: 'Both change in one transaction. A table is freed only when no unpaid invoice is left on it.',
        vi: 'Cả hai đổi trong cùng một transaction. Bàn chỉ được trả khi không còn hóa đơn chưa thanh toán.',
      },
    },
    {
      title: { en: 'Three roles, checked on the server', vi: 'Ba vai trò, kiểm tra ở server' },
      text: {
        en: 'Owner, manager and staff each see and change only what their role and branch allow.',
        vi: 'Chủ quán, quản lý và nhân viên chỉ xem và sửa được những gì vai trò và chi nhánh cho phép.',
      },
    },
    {
      title: { en: 'Revenue forecast', vi: 'Dự báo doanh thu' },
      text: {
        en: 'A separate AI service forecasts monthly revenue per drink. The backend starts it on a schedule and shows the trend.',
        vi: 'Một dịch vụ AI riêng dự báo doanh thu từng món theo tháng. Backend chạy theo lịch và hiển thị xu hướng.',
      },
    },
    {
      title: { en: 'Revenue reports', vi: 'Báo cáo doanh thu' },
      text: {
        en: 'Paid invoices are totalled by branch and period, and can be exported.',
        vi: 'Hóa đơn đã thanh toán được tổng hợp theo chi nhánh, khoảng thời gian và có thể xuất ra tệp.',
      },
    },
    {
      title: { en: 'Automatic deployment', vi: 'Triển khai tự động' },
      text: {
        en: 'A push to the production branch builds a Docker image with GitHub Actions and restarts the service on an Azure virtual machine.',
        vi: 'Mỗi lần push lên nhánh production, GitHub Actions build Docker image và khởi động lại dịch vụ trên máy ảo Azure.',
      },
    },
    {
      title: { en: 'Changes can be traced', vi: 'Truy vết được thay đổi' },
      text: {
        en: 'Flyway versions the database, soft delete keeps old records, and every response carries a trace ID.',
        vi: 'Flyway quản lý phiên bản cơ sở dữ liệu, xóa mềm giữ lại dữ liệu cũ, mỗi phản hồi đều có trace ID.',
      },
    },
  ],
};

export const projects = [
  {
    title: { en: 'E-Coffee, management for one shop', vi: 'E-Coffee, quản lý một quán cà phê' },
    text: {
      en: 'A management app for one coffee shop, in ASP.NET Core MVC. It covers the menu, orders, accounts and revenue. An order becomes paid only through the payment step, never by editing its status, and repeated failed logins lock the account.',
      vi: 'Ứng dụng quản lý cho một quán cà phê, viết bằng ASP.NET Core MVC, gồm thực đơn, đơn hàng, tài khoản và doanh thu. Đơn chỉ chuyển sang đã thanh toán qua bước thanh toán, không thể sửa trạng thái bằng tay; đăng nhập sai nhiều lần sẽ bị khóa tài khoản.',
    },
    time: '01/2026 – 03/2026',
    role: { en: 'Solo', vi: 'Làm một mình' },
    stack: 'ASP.NET Core 8 MVC, Entity Framework Core, SQL Server, Bootstrap',
    links: [{ label: { en: 'Code', vi: 'Mã nguồn' }, url: `${GITHUB}/coffee_shop_management_system` }],
    image: {
      name: 'e-coffee',
      width: 1500,
      height: 690,
      alt: { en: 'Drink management page of E-Coffee', vi: 'Trang quản lý đồ uống của E-Coffee' },
    },
  },
  {
    title: { en: 'Map coloring solver', vi: 'Giải bài toán tô màu bản đồ' },
    text: {
      en: 'Upload a black and white map and the app colours it so that no two neighbours match, then replays every step. Coursework for the Artificial Intelligence class.',
      vi: 'Tải lên một bản đồ trắng đen, ứng dụng tô màu sao cho hai vùng kề nhau không trùng màu rồi chiếu lại từng bước giải. Đồ án môn Trí tuệ nhân tạo.',
    },
    time: '05/2026',
    role: {
      en: 'Team project. I wrote the solver: backtracking with the degree heuristic',
      vi: 'Dự án nhóm. Tôi viết phần giải thuật: quay lui kết hợp heuristic bậc',
    },
    stack: 'Python, Flask, OpenCV, JavaScript',
    links: [{ label: { en: 'Code', vi: 'Mã nguồn' }, url: `${GITHUB}/map-coloring/tree/develop` }],
    image: {
      name: 'map-coloring',
      width: 800,
      height: 369,
      alt: {
        en: 'A blank map beside the same map filled with four colours',
        vi: 'Bản đồ trống bên cạnh bản đồ đã tô bằng bốn màu',
      },
    },
  },
  {
    title: { en: 'Todo List for Windows', vi: 'Todo List trên Windows' },
    text: {
      en: 'A desktop app where people sort tasks into categories and an administrator manages users. The code is split into three layers: forms, services and repositories.',
      vi: 'Ứng dụng desktop để sắp xếp công việc theo danh mục, có trang quản trị người dùng. Code chia ba tầng: Forms, Services và Repository.',
    },
    time: '11/2025 – 12/2025',
    role: { en: 'Solo', vi: 'Làm một mình' },
    stack: 'C#, .NET 8 WinForms, Entity Framework Core, SQL Server',
    links: [{ label: { en: 'Code', vi: 'Mã nguồn' }, url: `${GITHUB}/WinForms_Todo-List` }],
    image: {
      name: 'todo-list',
      width: 800,
      height: 417,
      alt: { en: 'Task window of the Todo List app', vi: 'Cửa sổ công việc của ứng dụng Todo List' },
    },
  },
];

// Work without a public repository yet
export const moreProjects = [
  {
    title: { en: 'Forecasting coffee shop sales with ARIMA and XGBoost', vi: 'Dự báo doanh số quán cà phê bằng ARIMA và XGBoost' },
    meta: { en: 'Research report, 09/2026 – 10/2026', vi: 'Báo cáo nghiên cứu khoa học, 09/2026 – 10/2026' },
    text: {
      en: 'Compares the hybrid model’s performance on 149,116 sales records.',
      vi: 'Đánh giá và so sánh hiệu năng mô hình lai trên 149.116 bản ghi bán hàng.',
    },
  },
  {
    title: { en: 'Campus Event Manager', vi: 'Campus Event Manager' },
    meta: { en: 'Java Swing, PostgreSQL, 11/2026', vi: 'Java Swing, PostgreSQL, 11/2026' },
    text: {
      en: 'A desktop app for university events: faculties, students, registration and attendance.',
      vi: 'Ứng dụng desktop quản lý sự kiện trong trường: khoa, sinh viên, đăng ký tham gia và điểm danh.',
    },
  },
  {
    title: { en: 'Personal Subscription Reminder', vi: 'Nhắc gia hạn gói đăng ký cá nhân' },
    meta: { en: 'Python 3.12, PostgreSQL in Docker, 09/2026 – 10/2026', vi: 'Python 3.12, PostgreSQL trên Docker, 09/2026 – 10/2026' },
    text: {
      en: 'A desktop app that tracks recurring services and reminds you before they renew.',
      vi: 'Ứng dụng desktop theo dõi các dịch vụ trả phí định kỳ và nhắc lịch gia hạn.',
    },
  },
  {
    title: { en: 'Healmind', vi: 'Healmind' },
    meta: { en: 'ASP.NET Core 8 MVC, Entity Framework Core, MySQL, 05/2026', vi: 'ASP.NET Core 8 MVC, Entity Framework Core, MySQL, 05/2026' },
    text: {
      en: 'A web platform for a mental health start-up idea.',
      vi: 'Nền tảng web cho một ý tưởng khởi nghiệp về sức khỏe tinh thần.',
    },
  },
];
