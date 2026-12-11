const thamSo = new URLSearchParams(window.location.search);
const id = Number(thamSo.get("id"));

const kh = khoaHoc.find(function (k) {
  return k.id === id;
});

const khung = document.querySelector("#chi-tiet");

if (!kh) {
  khung.innerHTML = "<p>Không tìm thấy khóa học này.</p>";
} else {
  document.title = kh.ten + " - EduPlatform";

  let danhSachBai = "";
  for (let i = 0; i < kh.baiHoc.length; i++) {
    danhSachBai += `
      <li>
        <a href="bai-hoc.html?khoa=${kh.id}&bai=${i}">
          Bài ${i + 1}: ${kh.baiHoc[i].ten}
        </a>
      </li>`;
  }

  khung.innerHTML = `
    <div class="dau-trang-khoa-hoc">
      <div class="anh-bia-lon">📚</div>
      <div>
        <h1>${kh.ten}</h1>
        <p class="giang-vien">Giảng viên: ${kh.giangVien}</p>
        <p>${kh.moTa}</p>
      </div>
    </div>

    <h2>Nội dung khóa học (${kh.baiHoc.length} bài)</h2>
    <ul class="danh-sach-bai">${danhSachBai}</ul>
  `;
}