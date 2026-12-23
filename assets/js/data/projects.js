// Project content, written for readers who do not code.
const GITHUB = 'https://github.com/NgoGiaBao2203';

// The main project gets its own section; every other project is one line in the list below.
export const mainProject = {
  title: { en: 'Coffee Shop Chain', vi: 'Coffee Shop Chain' },
  text: {
    en: 'For owners with more than one coffee shop. Menu, tables, orders, bills, staff and revenue are all in one place. I did everything on my own: design, code and putting it online.',
    vi: 'Dành cho chủ quán có nhiều chi nhánh. Thực đơn, bàn, gọi món, hóa đơn, nhân viên, doanh thu đều xem ở một chỗ. Tôi làm một mình, từ thiết kế, viết code đến đưa lên mạng.',
  },
  meta: { en: 'Solo project, 07/2026 – 12/2026', vi: 'Dự án cá nhân, 07/2026 – 12/2026' },
  screens: [
    {
      name: 'chain-forecasts',
      title: { en: 'Revenue forecast for the next 3 months', vi: 'Dự báo doanh thu 3 tháng tới' },
      text: {
        en: 'The owner sees revenue month by month and a forecast for the next 3 months, for the whole chain or for one drink. I built it from my own research, using 149,116 rows of sales data.',
        vi: 'Chủ quán xem được doanh thu từng tháng và dự báo cho 3 tháng tới, tính cả chuỗi hoặc từng món. Phần này tôi làm từ nghiên cứu của mình, dùng 149.116 dòng dữ liệu bán hàng.',
      },
    },
    {
      name: 'chain-tables',
      title: { en: 'See which tables are free', vi: 'Nhìn là biết bàn nào còn trống' },
      text: {
        en: 'Green is free, red is taken, yellow is reserved. When the guests have paid, the table goes back to free.',
        vi: 'Xanh là trống, đỏ là có khách, vàng là đặt trước. Khách trả tiền xong, bàn tự về trống.',
      },
    },
    {
      name: 'chain-invoices',
      title: { en: 'Bills are easy to check', vi: 'Hóa đơn dễ kiểm tra' },
      text: {
        en: 'You can see who made it, for which table, and whether it is paid. Once paid or cancelled, it can no longer be edited.',
        vi: 'Xem được ai lập, bàn nào, trả tiền chưa. Hóa đơn đã thanh toán hoặc đã hủy thì không sửa được nữa.',
      },
    },
  ],
  phone: {
    title: { en: 'It works on phones too', vi: 'Dùng được trên điện thoại' },
    text: {
      en: 'Staff take orders at the table. The owner can check from anywhere.',
      vi: 'Nhân viên gọi món tại bàn. Chủ quán đi đâu cũng xem được.',
    },
  },
  points: [
    {
      title: { en: 'Owner', vi: 'Chủ quán' },
      text: {
        en: 'Sees all branches, revenue, staff and the forecast.',
        vi: 'Xem hết các chi nhánh, doanh thu, nhân viên và dự báo.',
      },
    },
    {
      title: { en: 'Manager', vi: 'Quản lý' },
      text: {
        en: 'Looks after one branch: menu, tables, staff, revenue.',
        vi: 'Lo một chi nhánh: thực đơn, bàn, nhân viên, doanh thu.',
      },
    },
    {
      title: { en: 'Staff', vi: 'Nhân viên' },
      text: {
        en: 'Takes orders, takes payment, updates the tables.',
        vi: 'Gọi món, thu tiền, cập nhật bàn.',
      },
    },
  ],
  stack: 'React, TypeScript, Java Spring Boot, PostgreSQL, ARIMA, XGBoost, Docker, Azure',
  links: [
    { label: { en: 'Frontend code', vi: 'Mã nguồn frontend' }, url: `${GITHUB}/coffee-shop-fe/tree/develop` },
    { label: { en: 'Backend code', vi: 'Mã nguồn backend' }, url: `${GITHUB}/coffee-shop-be/tree/develop` },
  ],
};

export const otherProjects = [
  {
    title: { en: 'E-Coffee', vi: 'E-Coffee' },
    text: {
      en: 'Orders, menu, accounts and revenue for one coffee shop.',
      vi: 'Quản lý đơn hàng, thực đơn, tài khoản và doanh thu cho một quán.',
    },
    meta: 'ASP.NET Core, 03/2026',
    url: `${GITHUB}/coffee_shop_management_system`,
  },
  {
    title: { en: 'Todo List', vi: 'Todo List' },
    text: {
      en: 'A Windows app for writing down tasks and grouping them.',
      vi: 'Ứng dụng Windows để ghi việc cần làm và chia theo nhóm.',
    },
    meta: 'C#, 12/2025',
    url: `${GITHUB}/WinForms_Todo-List`,
  },
];
