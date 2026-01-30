// khai báo các biến cần thiết
//- Tên người dùng (Ví dụ: "Nguyen Van A")
//- Vai trò (Nhập một trong các từ: "admin", "student", "guest")
//- Số dư tài khoản thẻ (Ví dụ: "50000" hoặc để rỗng/0 nếu hết tiền)
//- Trạng thái thẻ thư viện (Nhập "true" nếu đang hoạt động, hoặc để rỗng/nhập khác để coi như bị khóa)
//- Số ngày quá hạn trả sách (Ví dụ: 0 là đúng hạn, 5 là quá hạn 5 ngày)

let userName = "Nguyễn Văn A";
let role = "Student";
let blance = 50000;
let cardStatus = true;
let expirationDate = 5;

// 2. Kiểm tra quyền truy cập dựa vào biến Vai trò (cần chuẩn hóa về chữ thường trước khi check):
// - Nếu là "admin": In ra "Chào Admin, bạn có toàn quyền hệ thống".
// - Nếu là "student": In ra "Chào sinh viên, bạn có thể mượn sách".
// - Nếu là "guest": In ra "Chào khách, bạn chỉ có thể đọc tại chỗ".
// - Trường hợp khác (default): In ra "Lỗi: Vai trò không hợp lệ!".

switch (role) {
    case "admin":
        console.log("Chào Admin, bạn có toàn quyền hệ thống");
        break;
    case "Student":
        console.log("Chào sinh viên, bạn có thể mượn sách");

// 3.Kiểm tra điều kiện mượn sách:
// Người dùng CHỈ ĐƯỢC PHÉP mượn sách khi thỏa mãn các điều kiện sau:
// - Tên người dùng không được để trống (Gợi ý: Kiểm tra Truthy/Falsy).
// - Vai trò phải là "student" HOẶC "admin".
// - Số dư tài khoản phải lớn hơn 0 VÀ Trạng thái thẻ phải là true (Hoạt động).
// Nếu đủ điều kiện: In ra "ĐƯỢC PHÉP MƯỢN SÁCH".
// Nếu không đủ điều kiện: In ra "YÊU CẦU BỊ TỪ CHỐI" và ghi rõ lý do (nếu có thể).
if (userName && blance > 0 && cardStatus) {
    console.log("ĐƯỢC PHÉP MƯỢN SÁCH");
} else {
    // Kiểm tra các trường hợp lỗi
    if (!userName) {
        console.log("YÊU CẦU BỊ TỪ CHỐI. lý do: tên người dùng bin trống!");
    } else if (blance <= 0) {
        console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: Số due trong thẻ không đủ!",)
    } else {
        console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: thẻ không hoạt động!");
    }
}
break;

    case "guest":
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
        break;

    default:
        console.log("Lỗi: Vai trò không hợp lệ");
        break;
}
