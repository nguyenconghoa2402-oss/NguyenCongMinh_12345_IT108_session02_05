// Sự khác nhau giữa 2 toán tử so sánh: == và ===
// Toán tử == sẽ so sánh tương đối: chỉ so sánh giá trị, không quan tâm đến kiểu dữ liệu (hạn chế)
// Toán tử == sẽ so sánh tuyệt đối: so sánh cả giá trị và kiểu dữ liệu của 1 biến (nên dùng)
const variable_1 = 10;
const variable_2 = "10";

console.log("Sự khác nhau khi dùng == ", variable_1 == variable_2);
console.log("Sự khác nhau khi dùng == ", variable_1 === variable_2);

// Sự khác nhau giữa toán tử so sánh: != và !==

console.log("Khác nhau với toán tử != ", variable_1 != variable_2); //false
// logic kiểm tra với !=
// 1. So sánh giá trị của 2 biến (không quan tâm kiểu dữ liệu) => lúc này kết quả sẽ là true
// 2. Phủ định lại kết quả trên: !true => false

console.log("Khác nhau với toán tử != ", variable_1 !== variable_2); // false
// logic kiểm tra với !==
// 1. So sánh giá trị và kiểu dữ liệu của 2 biến => lúc này kết quả sẽ là flase
// 2. Phủ định lại kết quả trên: !flase => true

// Toán tử logic (&& - AND || - OR)
// 1. Toán tử AND: logic sử lý: Duyệt từ trái qua phải, nếu khối bên trái đúng thì tiếp tục duyệt
// duyệt đến lúc nào kết thúc thì trả về khối cuối cùng

const statement_1 = 5 > 2 && 10 > 5 && 10 && 5;
console.log("Result: ", statement_1);

// 2. Toán tử OR: logic sử lý duyệt từ trái qua phải, nếu chỉ cần 1 điều kiện đúng thì sẽ lấy chính 
// khối đó
const statement_2 = 5 > 2 || 4 > 3 || 10;
console.log("Result_2 ", statement_2);

// Câu lạnh rẽ nhánh 
// 1. Nếu có 1 điều kiện
const myAge = 18;
if (myAge >= 18) {
    console.log("Đủ tuổi lái xe!");
}

// 2. Nếu có 2 điều kiện
if (myAge >= 18) {
    console.log("Đủ tuổi lái xe!");
} else {
    console.log("Chưa đủ tuổi lái xe!");
}

// 3. Nếu có từ 2 điều kiện trở lên, và điều kiện phải nằm trong khoảng
// if(){
     
// } else (){

// } else {}


// 4. Sử dụng switch/case: thường được sử dụng trong trường hợp bộ 
// điều kiện là phép so sánh 1 biến với 1 tập hợp các giá trị 
// Bài toán: Nhập vào số để in ra thứ trong tuần
const day = 3;

switch (day) {
    case 2:
        console.log("Thứ 2");
        break;
    case 3:
        console.log("Thứ 3");
        break;
    case 4:
        console.log("Thứ 4");
        break;
    case 5:
        console.log("Thứ 5");
        break;
    case 6:
        console.log("Thứ 6");
        break;
    case 7:
        console.log("Thứ 7");
        break;
    case 8:
        console.log("Chủ nhật");
        break;
    default:
        console.log("Giá trị nhập vào không hợp lệ!");
        break;
}

// In ra tên quyền: cho các quyền sau: admin (Quản trị viên), user ( Người dùng),
// customer (Khách hàng), employee ( Nhân viên)
const role = "admin"; 

switch (role) {
    case "admin":
        console.log("Quản trị viên");
        break;

    case "customer":
        console.log("Người dùng");
        break;
    
}