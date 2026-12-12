const form = document.querySelector("#form-dang-nhap");
const oEmail = document.querySelector("#o-email");
const oMatKhau = document.querySelector("#o-mat-khau");
const nutDangNhap = document.querySelector("#nut-dang-nhap");
const nutDangKy = document.querySelector("#nut-dang-ky");
const thongBao = document.querySelector("#thong-bao");

function hienThongBao(noiDung, laLoi) {
  thongBao.textContent = noiDung;
  thongBao.className = laLoi ? "thong-bao loi" : "thong-bao thanh-cong";
}

function batTat(dangXuLy) {
  nutDangNhap.disabled = dangXuLy;
  nutDangKy.disabled = dangXuLy;
}

function dichLoi(error) {
  const m = error.message || "";
  if (m.includes("Invalid login credentials")) {
    return "Email hoặc mật khẩu không đúng.";
  }
  if (m.includes("already registered")) {
    return "Email này đã được đăng ký.";
  }
  if (m.includes("Password should be")) {
    return "Mật khẩu chưa đủ mạnh (cần ít nhất 6 ký tự).";
  }
  if (m.includes("Email not confirmed")) {
    return "Email chưa được xác nhận.";
  }
  if (m.toLowerCase().includes("rate limit")) {
    return "Thao tác quá nhiều lần, vui lòng thử lại sau.";
  }
  return "Có lỗi xảy ra: " + m;
}

// Đã đăng nhập rồi thì về trang chủ
async function kiemTraDaDangNhap() {
  const { data } = await db.auth.getSession();
  if (data.session) {
    window.location.href = "index.html";
  }
}
kiemTraDaDangNhap();

// Đăng nhập
form.addEventListener("submit", async function (e) {
  e.preventDefault();
  batTat(true);
  hienThongBao("Đang đăng nhập...", false);

  const { error } = await db.auth.signInWithPassword({
    email: oEmail.value.trim(),
    password: oMatKhau.value
  });

  if (error) {
    hienThongBao(dichLoi(error), true);
    batTat(false);
    return;
  }

  window.location.href = "index.html";
});

// Đăng ký
nutDangKy.addEventListener("click", async function () {
  if (!form.reportValidity()) {
    return;
  }

  batTat(true);
  hienThongBao("Đang tạo tài khoản...", false);

  const { data, error } = await db.auth.signUp({
    email: oEmail.value.trim(),
    password: oMatKhau.value
  });

  if (error) {
    hienThongBao(dichLoi(error), true);
    batTat(false);
    return;
  }

  if (data.session) {
    window.location.href = "index.html";
  } else {
    hienThongBao("Đã gửi email xác nhận. Vui lòng kiểm tra hộp thư rồi đăng nhập.", false);
    batTat(false);
  }
});