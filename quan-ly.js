const trangThai = document.querySelector("#trang-thai");
const khungQuanLy = document.querySelector("#khung-quan-ly");
const form = document.querySelector("#form-them-khoa");
const oTen = document.querySelector("#o-ten-khoa");
const oGiangVien = document.querySelector("#o-giang-vien-khoa");
const oMoTa = document.querySelector("#o-mo-ta-khoa");
const nutThem = document.querySelector("#nut-them-khoa");
const thongBao = document.querySelector("#thong-bao");
const danhSach = document.querySelector("#danh-sach-quan-ly");

let nguoiDung = null;
let hoSo = null;

function hienThongBao(noiDung, laLoi) {
  thongBao.textContent = noiDung;
  thongBao.className = laLoi ? "thong-bao loi" : "thong-bao thanh-cong";
}

async function khoiDong() {
  const { data } = await db.auth.getSession();

  if (!data.session) {
    window.location.href = "dang-nhap.html";
    return;
  }

  nguoiDung = data.session.user;

  const { data: hs } = await db
    .from("profiles")
    .select("ho_ten, vai_tro")
    .eq("id", nguoiDung.id)
    .maybeSingle();

  hoSo = hs;

  if (!hoSo || (hoSo.vai_tro !== "giang_vien" && hoSo.vai_tro !== "admin")) {
    trangThai.textContent = "Bạn không có quyền truy cập trang này.";
    return;
  }

  trangThai.hidden = true;
  khungQuanLy.hidden = false;
  oGiangVien.value = hoSo.ho_ten || "";
  taiDanhSach();
}

async function taiDanhSach() {
  danhSach.innerHTML = "<p>Đang tải...</p>";

  let truyVan = db
    .from("khoa_hoc")
    .select("id, ten, giang_vien, bai_hoc(id)")
    .order("id");

  // Giảng viên chỉ thấy khóa của mình, admin thấy tất cả
  if (hoSo.vai_tro !== "admin") {
    truyVan = truyVan.eq("giang_vien_id", nguoiDung.id);
  }

  const { data, error } = await truyVan;

  if (error) {
    console.error(error);
    danhSach.innerHTML = "<p>Không tải được dữ liệu.</p>";
    return;
  }

  if (data.length === 0) {
    danhSach.innerHTML = "<p>Bạn chưa có khóa học nào.</p>";
    return;
  }

  danhSach.innerHTML = "";
  for (const kh of data) {
    const dong = document.createElement("div");
    dong.className = "dong-quan-ly";
    dong.innerHTML = `
      <div>
        <strong>${thoatHtml(kh.ten)}</strong>
        <div class="phu">Giảng viên: ${thoatHtml(kh.giang_vien)} · ${kh.bai_hoc.length} bài</div>
      </div>
      <div class="nhom-nut">
        <a href="quan-ly-bai.html?khoa=${kh.id}">Quản lý bài học</a>
        <a href="khoa-hoc.html?id=${kh.id}">Xem</a>
        <button type="button" class="nut-xoa" data-id="${kh.id}">Xóa</button>
      </div>
    `;
    danhSach.appendChild(dong);
  }
}

// Thêm khóa học
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const ten = oTen.value.trim();
  const giangVien = oGiangVien.value.trim();
  const moTa = oMoTa.value.trim();

  if (ten === "" || giangVien === "") {
    hienThongBao("Vui lòng nhập tên khóa học và tên giảng viên.", true);
    return;
  }

  nutThem.disabled = true;
  hienThongBao("Đang lưu...", false);

  const { error } = await db.from("khoa_hoc").insert({
    ten: ten,
    giang_vien: giangVien,
    mo_ta: moTa,
    giang_vien_id: nguoiDung.id
  });

  nutThem.disabled = false;

  if (error) {
    console.error(error);
    hienThongBao("Không thêm được khóa học: " + error.message, true);
    return;
  }

  form.reset();
  oGiangVien.value = hoSo.ho_ten || "";
  hienThongBao("Đã thêm khóa học.", false);
  taiDanhSach();
});

// Xóa khóa học (bắt sự kiện ở khung danh sách cho mọi nút Xóa)
danhSach.addEventListener("click", async function (e) {
  const nut = e.target.closest(".nut-xoa");
  if (!nut) {
    return;
  }

  if (!confirm("Xóa khóa học này cùng toàn bộ bài học và tài liệu của nó?")) {
    return;
  }

  nut.disabled = true;

  const { data, error } = await db
    .from("khoa_hoc")
    .delete()
    .eq("id", Number(nut.dataset.id))
    .select();

  if (error) {
    alert("Không xóa được: " + error.message);
    nut.disabled = false;
    return;
  }

  // Khi bị RLS chặn, Supabase không báo lỗi mà chỉ xóa 0 dòng
  if (data.length === 0) {
    alert("Bạn không có quyền xóa khóa học này.");
    nut.disabled = false;
    return;
  }

  taiDanhSach();
});

khoiDong();