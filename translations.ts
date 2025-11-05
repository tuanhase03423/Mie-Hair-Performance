import { Translation } from "./types";

const en: Translation = {
  // Header
  facebookAria: "Facebook Profile",
  phoneAria: "Telephone/Zalo",
  telegramAria: "Telegram Profile",
  backToTopAria: "Back to top",
  scrollToTopAria: "Scroll to top",
  settingsAria: "Open settings",
  openUserGuideAria: "Open User Guide",
  howToUseThisApp: "How to Use This App",
  adminDashboard: "Manager Dashboard",
  employeeDashboard: "My Performance",

  // ThemeToggle & Controller
  toggleThemeAria: "Toggle theme",
  appearanceSettingsAria: "Appearance",
  themeLabel: "Theme",
  lightTheme: "Light",
  darkTheme: "Dark",
  accentColorLabel: "Accent Color",

  // LanguageSwitcher
  language: "Language",

  // Footer
  copyright: (year) => `© ${year} Mie Hair. All rights reserved.`,
  contactUs: "Contact Us",

  // TopBar
  yourSession: "Your Session",
  ipAddress: "IP",
  sessionTime: "Time",
  liveActivity: "Live Activity",
  liveActivityIdle: "Idle",
  liveActivityOnShift: "On Shift",
  activeSubs: "Employees Working",
  totalHoursTicker: "Hours Today",
  userMonthlyHours: "My Monthly Hours",

  // Auth
  authHeader: "Welcome to Mie Hair",
  authPrompt: "Sign in to your account to continue.",
  authPromptLogin: "Don't have an account?",
  emailLabel: "Email address",
  passwordLabel: "Password",
  signIn: "Sign In",
  signUp: "Sign Up",
  signOut: "Sign Out",
  signingIn: "Signing In...",
  signingUp: "Signing Up...",
  magicLinkSent: "Check your email for the login link!",
  signInToContinue: "Sign in to continue",
  cancel: "Cancel",

  // Account Modal
  accountSettings: "Account Settings",
  profile: "Profile",
  password: "Password",
  updateProfile: "Update Profile",
  fullName: "Full Name",
  avatar: "Avatar",
  uploading: "Uploading...",
  uploadAvatar: "Upload Avatar",
  update: "Update",
  updating: "Updating...",
  profileUpdated: "Profile updated successfully!",
  changePassword: "Change Password",
  newPassword: "New Password",
  confirmNewPassword: "Confirm New Password",
  passwordUpdated: "Password updated successfully!",
  passwordsDoNotMatch: "Passwords do not match.",

  // Calendar Timesheet
  dashboardTitle: "Performance Calendar",
  startShift: "Start Shift",
  endShift: "End Shift",
  shiftInProgress: "Shift in Progress",
  shiftStartedAt: (time) => `Started at ${time}`,
  currentDuration: "Duration",
  totalHours: "hrs",
  signInToTrackTime: "Please sign in to track your time.",

  // Calendar
  monthNames: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  dayNames: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  today: "Today",

  // Date Range Selector
  dateRange: "Date Range",
  thisWeek: "This Week",
  lastWeek: "Last Week",
  thisMonth: "This Month",
  lastMonth: "Last Month",
  year: "Year",
  month: "Month",

  // Monthly Summary
  monthlySummary: "Performance Summary",
  totalHoursWorked: "Total Hours Worked",
  totalWorkDays: "Total Work Days",
  totalShifts: "Total Shifts",
  averageHoursPerDay: "Average Hours/Day",
  dailyHoursOverview: "Daily Hours Overview",

  // Admin Dashboard
  allEmployees: "All Employees",
  selectEmployeePrompt: "Select an employee to view their performance.",
  timeEntriesFor: (name: string) => `Performance for ${name}`,
  noEntriesFound: "No entries found for this period.",
  addEntry: "Add Entry",
  editEntry: "Edit Entry",
  manageEntries: "Manage Entries",
  deleteEntry: "Delete Entry",
  confirmDelete: "Confirm Delete",
  deleteConfirmationMessage: (entryInfo: string) => `Are you sure you want to delete this time entry? ${entryInfo}`,
  confirmDeleteEmployee: "Confirm Employee Deletion",
  deleteEmployeeConfirmationMessage: (name: string) => `Are you sure you want to delete ${name}? This will permanently delete their profile, all time entries, and notes. This action cannot be undone.`,
  date: "Date",
  startTime: "Start Time",
  endTime: "End Time",
  actions: "Actions",
  workDays: "Work Days",
  avgHours: "Avg Hours/Day",
  overallSummary: "Overall Summary",
  employeeLeaderboard: "Employee Leaderboard",
  todaysShifts: "Today's Shifts",

  // Generic Actions
  close: "Close",
  save: "Save",
  
  // Add/Edit Time Entry Modal
  addNewTimeEntry: "Add New Time Entry",
  
  // Performance Review Modal
  editPerformanceReview: "Edit Performance Review",
  score: "Score",
  comments: "Comments",

  // Cart & Checkout
  yourCart: "Your Cart",
  remove: "Remove",
  emptyCart: "Your cart is empty",
  emptyCartPrompt: "Looks like you haven't added anything yet.",
  subtotal: "Subtotal",
  checkout: "Proceed to Checkout",
  addToCart: "Add to Cart",
  addedToCart: "Added!",
  purchaseSuccessful: "Purchase Successful!",
  purchaseSuccessfulMessage: "Thank you for your order. A confirmation has been sent to your email.",
  checkoutTitle: "Confirm Your Order",
  quantity: "Quantity",
  total: "Total",
  confirmPurchase: "Confirm Purchase",

  // Admin Modals
  employee: "Employee",
  selectEmployee: "Select an Employee",
  editEmployeeProfile: "Edit Employee Profile",
  role: "Position",
  admin: "Manager",

  // User Guide
  userGuide_s1_title: "Getting Started",
  userGuide_s1_l1_strong: "Sign In:",
  userGuide_s1_l1_text: "Use your provided credentials to log into the application.",
  userGuide_s1_l2_strong: "Dashboard Overview:",
  userGuide_s1_l2_text: "The main dashboard shows your monthly performance calendar at a glance.",
  userGuide_s1_l3_strong: "Start/End Shift:",
  userGuide_s1_l3_text: "Use the prominent 'Start Shift' and 'End Shift' buttons in the header to clock in and out.",
  userGuide_s1_l4_strong: "Live Ticker:",
  userGuide_s1_l4_text: "The top bar shows live data, including how many employees are currently working and your total hours for the month.",

  userGuide_s2_title: "Managing Your Time",
  userGuide_s2_l1_strong: "Calendar View:",
  userGuide_s2_l1_text: "Each day on the calendar displays your total hours worked. Hover over a day to see a detailed breakdown of your shifts.",
  userGuide_s2_l2_strong: "Adding Entries:",
  userGuide_s2_l2_text: "Click the 'Add Entry' button to manually add a past time entry if you forgot to clock in.",
  userGuide_s2_l3_strong: "Editing Entries:",
  userGuide_s2_l3_text: "Hover over a day with entries and click the edit icon in the tooltip to correct the start or end times of a shift.",
  userGuide_s2_l4_strong: "Daily Notes:",
  userGuide_s2_l4_text: "Click on any day in the calendar to add a note. You can include text and attach a file (like a photo) for reference.",
  userGuide_s2_l5_strong: "Performance Summary:",
  userGuide_s2_l5_text: "Above the calendar, you can see a summary of your total hours, work days, and shifts for the selected period.",

  userGuide_s3_title: "Manager Dashboard",
  userGuide_s3_l1_strong: "Switch to Manager View:",
  userGuide_s3_l1_text: "If you are a manager, use the toggle in the header to switch to the 'Manager Dashboard'.",
  userGuide_s3_l2_strong: "View Employee Data:",
  userGuide_s3_l2_text: "Select an employee from the list on the left to view their detailed timesheet and performance data.",
  userGuide_s3_l3_strong: "Overall Summary:",
  userGuide_s3_l3_text: "The 'Overall Summary' view shows a leaderboard and aggregated statistics for all employees.",
  userGuide_s3_l4_strong: "Manage Entries:",
  userGuide_s3_l4_text: "As a manager, you can add, edit, or delete time entries for any employee.",

  userGuide_s4_title: "Account & Settings",
  userGuide_s4_l1_strong: "Account Settings:",
  userGuide_s4_l1_text: "Click on your name in the header to open the account modal. Here you can update your full name and avatar.",
  userGuide_s4_l2_strong: "Change Password:",
  userGuide_s4_l2_text: "In the account modal, switch to the 'Password' tab to update your password.",
  userGuide_s4_l3_strong: "Appearance:",
  userGuide_s4_l3_text: "Use the settings icon in the header to switch between light and dark themes or change the application's language.",

  userGuide_s5_title: "Database Setup (for Developers)",
  userGuide_s5_l1_strong: "Supabase Credentials:",
  userGuide_s5_l1_text: "To run the application, you must configure your Supabase project URL and anon key in the `lib/supabase.ts` file.",
  userGuide_s5_l2_strong: "Database Schema:",
  userGuide_s5_l2_text: "After connecting to your Supabase project, you must run the provided SQL script to create the necessary tables (`profiles`, `time_entries`, etc.).",
  userGuide_s5_l3_strong: "Storage Bucket:",
  userGuide_s5_l3_text: "For file attachments in daily notes, ensure you have created a Supabase Storage bucket named `daily_attachments` and configured the appropriate access policies.",
};

const vi: Translation = {
  // Header
  facebookAria: "Hồ sơ Facebook",
  phoneAria: "Điện thoại/Zalo",
  telegramAria: "Hồ sơ Telegram",
  backToTopAria: "Quay về đầu trang",
  scrollToTopAria: "Cuộn lên đầu trang",
  settingsAria: "Mở cài đặt",
  openUserGuideAria: "Mở Hướng dẫn sử dụng",
  howToUseThisApp: "Hướng dẫn sử dụng ứng dụng",
  adminDashboard: "Trang Quản lý",
  employeeDashboard: "Hiệu suất của tôi",

  // ThemeToggle & Controller
  toggleThemeAria: "Chuyển đổi giao diện",
  appearanceSettingsAria: "Giao diện",
  themeLabel: "Giao diện",
  lightTheme: "Sáng",
  darkTheme: "Tối",
  accentColorLabel: "Màu nhấn",

  // LanguageSwitcher
  language: "Ngôn ngữ",

  // Footer
  copyright: (year) => `© ${year} Mie Hair. Đã đăng ký bản quyền.`,
  contactUs: "Liên hệ",

  // TopBar
  yourSession: "Phiên của bạn",
  ipAddress: "IP",
  sessionTime: "Thời gian",
  liveActivity: "Hoạt động",
  liveActivityIdle: "Nghỉ",
  liveActivityOnShift: "Trong ca",
  activeSubs: "Nhân viên đang làm việc",
  totalHoursTicker: "Tổng giờ hôm nay",
  userMonthlyHours: "Giờ của tôi tháng này",
  
  // Auth
  authHeader: "Chào mừng đến với Mie Hair",
  authPrompt: "Đăng nhập để tiếp tục.",
  authPromptLogin: "Chưa có tài khoản?",
  emailLabel: "Địa chỉ email",
  passwordLabel: "Mật khẩu",
  signIn: "Đăng nhập",
  signUp: "Đăng ký",
  signOut: "Đăng xuất",
  signingIn: "Đang đăng nhập...",
  signingUp: "Đang đăng ký...",
  magicLinkSent: "Kiểm tra email của bạn để lấy liên kết đăng nhập!",
  signInToContinue: "Đăng nhập để tiếp tục",
  cancel: "Hủy",

  // Account Modal
  accountSettings: "Cài đặt tài khoản",
  profile: "Hồ sơ",
  password: "Mật khẩu",
  updateProfile: "Cập nhật hồ sơ",
  fullName: "Họ và tên",
  avatar: "Ảnh đại diện",
  uploading: "Đang tải lên...",
  uploadAvatar: "Tải ảnh đại diện",
  update: "Cập nhật",
  updating: "Đang cập nhật...",
  profileUpdated: "Hồ sơ đã được cập nhật thành công!",
  changePassword: "Đổi mật khẩu",
  newPassword: "Mật khẩu mới",
  confirmNewPassword: "Xác nhận mật khẩu mới",
  passwordUpdated: "Mật khẩu đã được cập nhật thành công!",
  passwordsDoNotMatch: "Mật khẩu không khớp.",
  
  // Calendar Timesheet
  dashboardTitle: "Lịch Hiệu Suất",
  startShift: "Bắt đầu Ca",
  endShift: "Kết thúc Ca",
  shiftInProgress: "Đang trong Ca làm việc",
  shiftStartedAt: (time) => `Bắt đầu lúc ${time}`,
  currentDuration: "Thời gian",
  totalHours: "giờ",
  signInToTrackTime: "Vui lòng đăng nhập để chấm công.",

  // Calendar
  monthNames: ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"],
  dayNames: ["CN", "T2", "T3", "T4", "T5", "T6", "T7"],
  today: "Hôm nay",

  // Date Range Selector
  dateRange: "Phạm vi ngày",
  thisWeek: "Tuần này",
  lastWeek: "Tuần trước",
  thisMonth: "Tháng này",
  lastMonth: "Tháng trước",
  year: "Năm",
  month: "Tháng",

  // Monthly Summary
  monthlySummary: "Thống Kê Hiệu Suất",
  totalHoursWorked: "Tổng Giờ Làm Việc",
  totalWorkDays: "Tổng Số Ngày Làm",
  totalShifts: "Tổng Số Ca",
  averageHoursPerDay: "Giờ Trung Bình/Ngày",
  dailyHoursOverview: "Tổng Quan Giờ Hàng Ngày",
  
  // Admin Dashboard
  allEmployees: "Tất cả Nhân viên",
  selectEmployeePrompt: "Chọn một nhân viên để xem hiệu suất.",
  timeEntriesFor: (name: string) => `Hiệu suất của ${name}`,
  noEntriesFound: "Không tìm thấy dữ liệu cho khoảng thời gian này.",
  addEntry: "Thêm ca",
  editEntry: "Sửa ca",
  manageEntries: "Quản lý Ca",
  deleteEntry: "Xóa ca",
  confirmDelete: "Xác nhận xóa",
  deleteConfirmationMessage: (entryInfo: string) => `Bạn có chắc muốn xóa ca làm việc này không? ${entryInfo}`,
  confirmDeleteEmployee: "Xác nhận Xóa Nhân viên",
  deleteEmployeeConfirmationMessage: (name: string) => `Bạn có chắc chắn muốn xóa ${name} không? Thao tác này sẽ xóa vĩnh viễn hồ sơ, tất cả các mục chấm công và ghi chú của họ. Không thể hoàn tác hành động này.`,
  date: "Ngày",
  startTime: "Giờ bắt đầu",
  endTime: "Giờ kết thúc",
  actions: "Hành động",
  workDays: "Ngày làm việc",
  avgHours: "Giờ TB/Ngày",
  overallSummary: "Tổng quan chung",
  employeeLeaderboard: "Bảng xếp hạng nhân viên",
  todaysShifts: "Các ca làm việc hôm nay",

  // Generic Actions
  close: "Đóng",
  save: "Lưu",

  // Add/Edit Time Entry Modal
  addNewTimeEntry: "Thêm Ca làm việc mới",

  // Performance Review Modal
  editPerformanceReview: "Chỉnh sửa Đánh giá Hiệu suất",
  score: "Điểm",
  comments: "Bình luận",

  // Cart & Checkout
  yourCart: "Giỏ hàng của bạn",
  remove: "Xóa",
  emptyCart: "Giỏ hàng của bạn đang trống",
  emptyCartPrompt: "Có vẻ như bạn chưa thêm gì vào giỏ hàng.",
  subtotal: "Tạm tính",
  checkout: "Tiến hành thanh toán",
  addToCart: "Thêm vào giỏ",
  addedToCart: "Đã thêm!",
  purchaseSuccessful: "Mua hàng thành công!",
  purchaseSuccessfulMessage: "Cảm ơn bạn đã đặt hàng. Một email xác nhận đã được gửi đến bạn.",
  checkoutTitle: "Xác nhận Đơn hàng",
  quantity: "Số lượng",
  total: "Tổng cộng",
  confirmPurchase: "Xác nhận Mua hàng",

  // Admin Modals
  employee: "Nhân viên",
  selectEmployee: "Chọn một Nhân viên",
  editEmployeeProfile: "Chỉnh sửa Hồ sơ Nhân viên",
  role: "Chức vụ",
  admin: "Quản lý",

  // User Guide
  userGuide_s1_title: "Bắt đầu",
  userGuide_s1_l1_strong: "Đăng nhập:",
  userGuide_s1_l1_text: "Sử dụng thông tin đăng nhập được cung cấp để vào ứng dụng.",
  userGuide_s1_l2_strong: "Tổng quan trang chính:",
  userGuide_s1_l2_text: "Trang chính hiển thị lịch hiệu suất hàng tháng của bạn.",
  userGuide_s1_l3_strong: "Bắt đầu/Kết thúc Ca:",
  userGuide_s1_l3_text: "Sử dụng các nút 'Bắt đầu Ca' và 'Kết thúc Ca' trên thanh tiêu đề để chấm công.",
  userGuide_s1_l4_strong: "Thông số trực tiếp:",
  userGuide_s1_l4_text: "Thanh trên cùng hiển thị dữ liệu trực tiếp, bao gồm số lượng nhân viên đang làm việc và tổng số giờ của bạn trong tháng.",

  userGuide_s2_title: "Quản lý Thời gian",
  userGuide_s2_l1_strong: "Xem lịch:",
  userGuide_s2_l1_text: "Mỗi ngày trên lịch hiển thị tổng số giờ làm việc của bạn. Di chuột qua một ngày để xem chi tiết các ca làm việc.",
  userGuide_s2_l2_strong: "Thêm ca:",
  userGuide_s2_l2_text: "Nhấp vào nút 'Thêm ca' để thêm thủ công một ca làm việc đã qua nếu bạn quên chấm công.",
  userGuide_s2_l3_strong: "Sửa ca:",
  userGuide_s2_l3_text: "Di chuột qua một ngày có ca làm và nhấp vào biểu tượng sửa trong chú giải công cụ để chỉnh sửa thời gian bắt đầu hoặc kết thúc của ca làm.",
  userGuide_s2_l4_strong: "Ghi chú hàng ngày:",
  userGuide_s2_l4_text: "Nhấp vào bất kỳ ngày nào trên lịch để thêm ghi chú. Bạn có thể bao gồm văn bản và đính kèm một tệp (như ảnh) để tham khảo.",
  userGuide_s2_l5_strong: "Thống kê hiệu suất:",
  userGuide_s2_l5_text: "Phía trên lịch, bạn có thể xem thống kê tổng số giờ, ngày làm việc và số ca của mình trong khoảng thời gian đã chọn.",

  userGuide_s3_title: "Trang Quản lý",
  userGuide_s3_l1_strong: "Chuyển sang chế độ xem Quản lý:",
  userGuide_s3_l1_text: "Nếu bạn là quản lý, sử dụng nút chuyển đổi trên thanh tiêu đề để chuyển sang 'Trang Quản lý'.",
  userGuide_s3_l2_strong: "Xem dữ liệu nhân viên:",
  userGuide_s3_l2_text: "Chọn một nhân viên từ danh sách bên trái để xem bảng chấm công và dữ liệu hiệu suất chi tiết của họ.",
  userGuide_s3_l3_strong: "Tổng quan chung:",
  userGuide_s3_l3_text: "Chế độ xem 'Tổng quan chung' hiển thị bảng xếp hạng và số liệu thống kê tổng hợp cho tất cả các nhân viên.",
  userGuide_s3_l4_strong: "Quản lý ca làm:",
  userGuide_s3_l4_text: "Với vai trò quản lý, bạn có thể thêm, sửa đổi hoặc xóa các ca làm việc cho bất kỳ nhân viên nào.",

  userGuide_s4_title: "Tài khoản & Cài đặt",
  userGuide_s4_l1_strong: "Cài đặt tài khoản:",
  userGuide_s4_l1_text: "Nhấp vào tên của bạn trên thanh tiêu đề để mở cửa sổ tài khoản. Tại đây bạn có thể cập nhật họ tên và ảnh đại diện.",
  userGuide_s4_l2_strong: "Đổi mật khẩu:",
  userGuide_s4_l2_text: "Trong cửa sổ tài khoản, chuyển sang tab 'Mật khẩu' để cập nhật mật khẩu của bạn.",
  userGuide_s4_l3_strong: "Giao diện:",
  userGuide_s4_l3_text: "Sử dụng biểu tượng cài đặt trên thanh tiêu đề để chuyển đổi giữa giao diện sáng và tối hoặc thay đổi ngôn ngữ của ứng dụng.",

  userGuide_s5_title: "Thiết lập Cơ sở dữ liệu (cho Lập trình viên)",
  userGuide_s5_l1_strong: "Thông tin Supabase:",
  userGuide_s5_l1_text: "Để chạy ứng dụng, bạn phải cấu hình URL dự án Supabase và khóa công khai (anon key) trong tệp `lib/supabase.ts`.",
  userGuide_s5_l2_strong: "Lược đồ cơ sở dữ liệu:",
  userGuide_s5_l2_text: "Sau khi kết nối với dự án Supabase, bạn phải chạy tập lệnh SQL được cung cấp để tạo các bảng cần thiết (`profiles`, `time_entries`, v.v.).",
  userGuide_s5_l3_strong: "Bộ chứa lưu trữ (Storage Bucket):",
  userGuide_s5_l3_text: "Đối với các tệp đính kèm trong ghi chú hàng ngày, hãy đảm bảo bạn đã tạo một Supabase Storage bucket có tên `daily_attachments` và cấu hình các chính sách truy cập phù hợp.",
};

const th: Translation = {
  // Header
  facebookAria: "โปรไฟล์ Facebook",
  phoneAria: "โทรศัพท์/Zalo",
  telegramAria: "โปรไฟล์ Telegram",
  backToTopAria: "กลับไปด้านบน",
  scrollToTopAria: "เลื่อนไปด้านบนสุด",
  settingsAria: "เปิดการตั้งค่า",
  openUserGuideAria: "เปิดคู่มือการใช้งาน",
  howToUseThisApp: "วิธีใช้แอพนี้",
  adminDashboard: "แดชบอร์ดผู้จัดการ",
  employeeDashboard: "ผลงานของฉัน",

  // ThemeToggle & Controller
  toggleThemeAria: "สลับธีม",
  appearanceSettingsAria: "ลักษณะ",
  themeLabel: "ธีม",
  lightTheme: "สว่าง",
  darkTheme: "มืด",
  accentColorLabel: "สีเน้น",

  // LanguageSwitcher
  language: "ภาษา",

  // Footer
  copyright: (year) => `© ${year} Mie Hair. สงวนลิขสิทธิ์`,
  contactUs: "ติดต่อเรา",

  // TopBar
  yourSession: "เซสชันของคุณ",
  ipAddress: "IP",
  sessionTime: "เวลา",
  liveActivity: "กิจกรรมสด",
  liveActivityIdle: "ว่าง",
  liveActivityOnShift: "อยู่ในกะ",
  activeSubs: "พนักงานกำลังทำงาน",
  totalHoursTicker: "ชั่วโมงรวมวันนี้",
  userMonthlyHours: "ชั่วโมงของฉันเดือนนี้",

  // Auth
  authHeader: "ยินดีต้อนรับสู่ Mie Hair",
  authPrompt: "ลงชื่อเข้าใช้บัญชีของคุณเพื่อดำเนินการต่อ",
  authPromptLogin: "ไม่มีบัญชี?",
  emailLabel: "ที่อยู่อีเมล",
  passwordLabel: "รหัสผ่าน",
  signIn: "ลงชื่อเข้าใช้",
  signUp: "ลงทะเบียน",
  signOut: "ออกจากระบบ",
  signingIn: "กำลังลงชื่อเข้าใช้...",
  signingUp: "กำลังลงทะเบียน...",
  magicLinkSent: "ตรวจสอบอีเมลของคุณสำหรับลิงค์เข้าสู่ระบบ!",
  signInToContinue: "ลงชื่อเข้าใช้เพื่อดำเนินการต่อ",
  cancel: "ยกเลิก",

  // Account Modal
  accountSettings: "ตั้งค่าบัญชี",
  profile: "โปรไฟล์",
  password: "รหัสผ่าน",
  updateProfile: "อัปเดตโปรไฟล์",
  fullName: "ชื่อเต็ม",
  avatar: "อวตาร",
  uploading: "กำลังอัปโหลด...",
  uploadAvatar: "อัปโหลดอวตาร",
  update: "อัปเดต",
  updating: "กำลังอัปเดต...",
  profileUpdated: "อัปเดตโปรไฟล์สำเร็จแล้ว!",
  changePassword: "เปลี่ยนรหัสผ่าน",
  newPassword: "รหัสผ่านใหม่",
  confirmNewPassword: "ยืนยันรหัสผ่านใหม่",
  passwordUpdated: "อัปเดตรหัสผ่านสำเร็จแล้ว!",
  passwordsDoNotMatch: "รหัสผ่านไม่ตรงกัน",
  
  // Calendar Timesheet
  dashboardTitle: "ปฏิทินผลการปฏิบัติงาน",
  startShift: "เริ่มกะ",
  endShift: "สิ้นสุดกะ",
  shiftInProgress: "อยู่ในกะ",
  shiftStartedAt: (time) => `เริ่มเมื่อ ${time}`,
  currentDuration: "ระยะเวลา",
  totalHours: "ชม.",
  signInToTrackTime: "กรุณาลงชื่อเข้าใช้เพื่อบันทึกเวลา",

  // Calendar
  monthNames: ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"],
  dayNames: ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"],
  today: "วันนี้",

  // Date Range Selector
  dateRange: "ช่วงวันที่",
  thisWeek: "สัปดาห์นี้",
  lastWeek: "สัปดาห์ที่แล้ว",
  thisMonth: "เดือนนี้",
  lastMonth: "เดือนที่แล้ว",
  year: "ปี",
  month: "เดือน",

  // Monthly Summary
  monthlySummary: "สรุปผลการปฏิบัติงาน",
  totalHoursWorked: "ชั่วโมงทำงานทั้งหมด",
  totalWorkDays: "วันทำงานทั้งหมด",
  totalShifts: "จำนวนกะทั้งหมด",
  averageHoursPerDay: "ชั่วโมงเฉลี่ย/วัน",
  dailyHoursOverview: "ภาพรวมชั่วโมงรายวัน",

  // Admin Dashboard
  allEmployees: "พนักงานทั้งหมด",
  selectEmployeePrompt: "เลือกพนักงานเพื่อดูผลงาน",
  timeEntriesFor: (name: string) => `ผลงานของ ${name}`,
  noEntriesFound: "ไม่พบรายการสำหรับช่วงเวลานี้",
  addEntry: "เพิ่มรายการ",
  editEntry: "แก้ไขรายการ",
  manageEntries: "จัดการรายการ",
  deleteEntry: "ลบรายการ",
  confirmDelete: "ยืนยันการลบ",
  deleteConfirmationMessage: (entryInfo: string) => `คุณแน่ใจหรือไม่ว่าต้องการลบรายการเวลานี้? ${entryInfo}`,
  confirmDeleteEmployee: "ยืนยันการลบพนักงาน",
  deleteEmployeeConfirmationMessage: (name: string) => `คุณแน่ใจหรือไม่ว่าต้องการลบ ${name}? การดำเนินการนี้จะลบโปรไฟล์ รายการเวลาทั้งหมด และบันทึกต่างๆ อย่างถาวร การกระทำนี้ไม่สามารถย้อนกลับได้`,
  date: "วันที่",
  startTime: "เวลาเริ่มต้น",
  endTime: "เวลาสิ้นสุด",
  actions: "การกระทำ",
  workDays: "วันทำงาน",
  avgHours: "ชม.เฉลี่ย/วัน",
  overallSummary: "สรุปโดยรวม",
  employeeLeaderboard: "กระดานผู้นำพนักงาน",
  todaysShifts: "กะทำงานวันนี้",

  // Generic Actions
  close: "ปิด",
  save: "บันทึก",
  
  // Add/Edit Time Entry Modal
  addNewTimeEntry: "เพิ่มรายการเวลาใหม่",

  // Performance Review Modal
  editPerformanceReview: "แก้ไขการประเมินผลการปฏิบัติงาน",
  score: "คะแนน",
  comments: "ความคิดเห็น",
  
  // Cart & Checkout
  yourCart: "ตะกร้าของคุณ",
  remove: "ลบ",
  emptyCart: "ตะกร้าของคุณว่างเปล่า",
  emptyCartPrompt: "ดูเหมือนว่าคุณยังไม่ได้เพิ่มอะไรลงในตะกร้า",
  subtotal: "ยอดรวม",
  checkout: "ดำเนินการชำระเงิน",
  addToCart: "เพิ่มลงตะกร้า",
  addedToCart: "เพิ่มแล้ว!",
  purchaseSuccessful: "ซื้อสำเร็จ!",
  purchaseSuccessfulMessage: "ขอบคุณสำหรับการสั่งซื้อของคุณ ได้ส่งการยืนยันไปยังอีเมลของคุณแล้ว",
  checkoutTitle: "ยืนยันการสั่งซื้อ",
  quantity: "จำนวน",
  total: "ทั้งหมด",
  confirmPurchase: "ยืนยันการซื้อ",

  // Admin Modals
  employee: "พนักงาน",
  selectEmployee: "เลือกพนักงาน",
  editEmployeeProfile: "แก้ไขโปรไฟล์พนักงาน",
  role: "ตำแหน่ง",
  admin: "ผู้จัดการ",
  
  // User Guide
  userGuide_s1_title: "เริ่มต้นใช้งาน",
  userGuide_s1_l1_strong: "ลงชื่อเข้าใช้:",
  userGuide_s1_l1_text: "ใช้ข้อมูลประจำตัวที่คุณได้รับเพื่อเข้าสู่ระบบแอปพลิเคชัน",
  userGuide_s1_l2_strong: "ภาพรวมแดชบอร์ด:",
  userGuide_s1_l2_text: "แดชบอร์ดหลักจะแสดงปฏิทินผลการปฏิบัติงานรายเดือนของคุณอย่างรวดเร็ว",
  userGuide_s1_l3_strong: "เริ่ม/สิ้นสุดกะ:",
  userGuide_s1_l3_text: "ใช้ปุ่ม 'เริ่มกะ' และ 'สิ้นสุดกะ' ที่เด่นชัดในส่วนหัวเพื่อบันทึกเวลาเข้าและออกจากงาน",
  userGuide_s1_l4_strong: "ตัวนับสด:",
  userGuide_s1_l4_text: "แถบด้านบนแสดงข้อมูลสด รวมถึงจำนวนพนักงานที่กำลังทำงานอยู่และชั่วโมงทั้งหมดของคุณในเดือนนี้",

  userGuide_s2_title: "การจัดการเวลาของคุณ",
  userGuide_s2_l1_strong: "มุมมองปฏิทิน:",
  userGuide_s2_l1_text: "แต่ละวันในปฏิทินจะแสดงชั่วโมงทำงานทั้งหมดของคุณ วางเมาส์เหนือวันเพื่อดูรายละเอียดกะของคุณ",
  userGuide_s2_l2_strong: "การเพิ่มรายการ:",
  userGuide_s2_l2_text: "คลิกปุ่ม 'เพิ่มรายการ' เพื่อเพิ่มรายการเวลาที่ผ่านมาด้วยตนเองหากคุณลืมบันทึกเวลา",
  userGuide_s2_l3_strong: "การแก้ไขรายการ:",
  userGuide_s2_l3_text: "วางเมาส์เหนือวันที่มีรายการและคลิกไอคอนแก้ไขในคำแนะนำเครื่องมือเพื่อแก้ไขเวลาเริ่มต้นหรือสิ้นสุดของกะ",
  userGuide_s2_l4_strong: "บันทึกประจำวัน:",
  userGuide_s2_l4_text: "คลิกที่วันใดก็ได้ในปฏิทินเพื่อเพิ่มบันทึก คุณสามารถใส่ข้อความและแนบไฟล์ (เช่น รูปภาพ) เพื่ออ้างอิงได้",
  userGuide_s2_l5_strong: "สรุปผลการปฏิบัติงาน:",
  userGuide_s2_l5_text: "เหนือปฏิทิน คุณสามารถดูสรุปชั่วโมงทำงานทั้งหมด วันทำงาน และจำนวนกะสำหรับช่วงเวลาที่เลือก",

  userGuide_s3_title: "แดชบอร์ดผู้จัดการ",
  userGuide_s3_l1_strong: "สลับไปที่มุมมองผู้จัดการ:",
  userGuide_s3_l1_text: "หากคุณเป็นผู้จัดการ ให้ใช้ปุ่มสลับในส่วนหัวเพื่อเปลี่ยนเป็น 'แดชบอร์ดผู้จัดการ'",
  userGuide_s3_l2_strong: "ดูข้อมูลพนักงาน:",
  userGuide_s3_l2_text: "เลือกพนักงานจากรายการทางด้านซ้ายเพื่อดูใบบันทึกเวลาและข้อมูลผลการปฏิบัติงานโดยละเอียด",
  userGuide_s3_l3_strong: "สรุปโดยรวม:",
  userGuide_s3_l3_text: "มุมมอง 'สรุปโดยรวม' จะแสดงกระดานผู้นำและสถิติรวมสำหรับพนักงานทุกคน",
  userGuide_s3_l4_strong: "จัดการรายการ:",
  userGuide_s3_l4_text: "ในฐานะผู้จัดการ คุณสามารถเพิ่ม แก้ไข หรือลบรายการเวลาสำหรับพนักงานคนใดก็ได้",

  userGuide_s4_title: "บัญชีและการตั้งค่า",
  userGuide_s4_l1_strong: "ตั้งค่าบัญชี:",
  userGuide_s4_l1_text: "คลิกที่ชื่อของคุณในส่วนหัวเพื่อเปิดหน้าต่างบัญชี ที่นี่คุณสามารถอัปเดตชื่อเต็มและอวตารของคุณได้",
  userGuide_s4_l2_strong: "เปลี่ยนรหัสผ่าน:",
  userGuide_s4_l2_text: "ในหน้าต่างบัญชี ให้สลับไปที่แท็บ 'รหัสผ่าน' เพื่ออัปเดตรหัสผ่านของคุณ",
  userGuide_s4_l3_strong: "ลักษณะ:",
  userGuide_s4_l3_text: "ใช้ไอคอนการตั้งค่าในส่วนหัวเพื่อสลับระหว่างธีมสว่างและมืด หรือเปลี่ยนภาษาของแอปพลิเคชัน",

  userGuide_s5_title: "การตั้งค่าฐานข้อมูล (สำหรับนักพัฒนา)",
  userGuide_s5_l1_strong: "ข้อมูลประจำตัว Supabase:",
  userGuide_s5_l1_text: "ในการรันแอปพลิเคชัน คุณต้องกำหนดค่า URL ของโปรเจ็กต์ Supabase และคีย์นิรนาม (anon key) ในไฟล์ `lib/supabase.ts`",
  userGuide_s5_l2_strong: "สคีมาฐานข้อมูล:",
  userGuide_s5_l2_text: "หลังจากเชื่อมต่อกับโปรเจ็กต์ Supabase ของคุณแล้ว คุณต้องรันสคริปต์ SQL ที่ให้มาเพื่อสร้างตารางที่จำเป็น (`profiles`, `time_entries` ฯลฯ)",
  userGuide_s5_l3_strong: "ที่เก็บข้อมูล (Storage Bucket):",
  userGuide_s5_l3_text: "สำหรับไฟล์แนบในบันทึกประจำวัน โปรดตรวจสอบให้แน่ใจว่าคุณได้สร้าง Supabase Storage bucket ชื่อ `daily_attachments` และกำหนดค่านโยบายการเข้าถึงที่เหมาะสมแล้ว",
};


export const translations = { en, vi, th };

export const languageOptions = [
    { id: 'en', name: 'English' },
    { id: 'vi', name: 'Tiếng Việt' },
    { id: 'th', name: 'ไทย' },
];