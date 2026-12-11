const khoaHoc = [
  { id: 1, ten: "HTML cơ bản", giangVien: "Cô Lan", moTa: "Làm quen với cấu trúc trang web." },
  { id: 2, ten: "Python nhập môn", giangVien: "Thầy Minh", moTa: "Bước đầu học lập trình với Python." },
  { id: 3, ten: "JavaScript cơ bản", giangVien: "Cô Hoa", moTa: "Làm trang web biết tương tác." }
];

const danhSach = document.querySelector("#danh-sach-khoa-hoc");
const oTen = document.querySelector("#o-ten");
const oGiangVien = document.querySelector("#o-giang-vien");
const nutThem = document.querySelector("#nut-them");

function hienThiThe(kh) {
  const the = document.createElement("div");
  the.className = "the-khoa-hoc";
  the.innerHTML = `
    <div class="anh-bia">📚</div>
    <div class="thong-tin">
      <h3>${kh.ten}</h3>
      <p>Giảng viên: ${kh.giangVien}</p>
      <p>${kh.moTa}</p>
    </div>
  `;
  danhSach.appendChild(the);
}

for (const kh of khoaHoc) {
  hienThiThe(kh);
}

nutThem.addEventListener("click", function () {
  const ten = oTen.value.trim();
  const giangVien = oGiangVien.value.trim();

  if (ten === "" || giangVien === "") {
    alert("Vui lòng nhập đủ tên khóa học và giảng viên");
    return;
  }

  const khoaHocMoi = {
    id: khoaHoc.length + 1,
    ten: ten,
    giangVien: giangVien,
    moTa: "Khóa học mới."
  };
  khoaHoc.push(khoaHocMoi);
  hienThiThe(khoaHocMoi);

  oTen.value = "";
  oGiangVien.value = "";
});