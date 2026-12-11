const khoaHoc = [
  { ten: "HTML cơ bản", giangVien: "Cô Lan" },
  { ten: "Python nhập môn", giangVien: "Thầy Minh" },
  { ten: "JavaScript cơ bản", giangVien: "Cô Hoa" }
];

const danhSach = document.querySelector("#danh-sach-khoa-hoc");

for (const kh of khoaHoc) {
  const the = document.createElement("div");
  the.className = "the-khoa-hoc";
  the.innerHTML = `<h2>${kh.ten}</h2><p>Giảng viên: ${kh.giangVien}</p>`;
  danhSach.appendChild(the);
}   