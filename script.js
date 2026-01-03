// Lấy màn hình hiển thị
let display = document.getElementById("display");

// Lưu số đang nhập
let current = "";

// Lưu phép toán
let operator = "";

// Lưu số đầu tiên
let firstNumber = "";

// Nhập số
function inputNumber(num) {
  if (current === "0") current = "";
  current += num;
  display.innerText = current;
}

// Nhập phép toán
function inputOperator(op) {
  if (current === "") return;
  firstNumber = current;
  operator = op;
  current = "";
}

// Xóa toàn bộ
function clearAll() {
  current = "";
  operator = "";
  firstNumber = "";
  display.innerText = "0";
}

// Xóa 1 ký tự
function clearOne() {
  current = current.slice(0, -1);
  display.innerText = current || "0";
}

// Tính kết quả
function calculate() {
  if (current === "" || operator === "") return;

  let a = Number(firstNumber);
  let b = Number(current);
  let result;

  switch (operator) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "*":
      result = a * b;
      break;
    case "/":
      result = b !== 0 ? a / b : "Lỗi";
      break;
    case "%":
      result = a % b;
      break;
  }

  display.innerText = result;
  current = result.toString();
  operator = "";
}
