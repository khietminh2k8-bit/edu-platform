
const danhSach = document.querySelector("#danh-sach-khoa-hoc");
const oTen = document.querySelector("#o-ten");
const oGiangVien = document.querySelector("#o-giang-vien");
const nutThem = document.querySelector("#nut-them");

function hienThiThe(kh) {
  const the = document.createElement("a");
  the.className = "the-khoa-hoc";
  the.href = `khoa-hoc.html?id=${kh.id}`;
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
    moTa: "Khóa học mới.",
    baiHoc: []
  };
  khoaHoc.push(khoaHocMoi);
  hienThiThe(khoaHocMoi);

  oTen.value = "";
  oGiangVien.value = "";
});