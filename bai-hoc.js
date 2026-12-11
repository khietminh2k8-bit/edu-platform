const thamSo = new URLSearchParams(window.location.search);
const idKhoa = Number(thamSo.get("khoa"));
const chiSoBai = Number(thamSo.get("bai"));

const kh = khoaHoc.find(function (k) {
  return k.id === idKhoa;
});

const khung = document.querySelector("#bai-hoc");
const lienKetQuayLai = document.querySelector("#lien-ket-quay-lai");

if (!kh || !kh.baiHoc[chiSoBai]) {
  khung.innerHTML = "<p>Không tìm thấy bài học này.</p>";
} else {
  const bai = kh.baiHoc[chiSoBai];

  document.title = bai.ten + " - " + kh.ten;
  lienKetQuayLai.href = `khoa-hoc.html?id=${kh.id}`;
  lienKetQuayLai.textContent = `← Quay lại ${kh.ten}`;

  // Video: có videoId thì nhúng YouTube, chưa có thì hiện khung trống
  let htmlVideo = "";
  if (bai.videoId) {
    htmlVideo = `
      <div class="khung-video">
        <iframe src="https://www.youtube.com/embed/${bai.videoId}"
                title="${bai.ten}" allowfullscreen></iframe>
      </div>`;
  } else {
    htmlVideo = `<div class="khung-video khung-video-trong">Chưa có video cho bài này</div>`;
  }

  // Tài liệu
  let htmlTaiLieu = "";
  if (bai.taiLieu.length === 0) {
    htmlTaiLieu = "<p>Chưa có tài liệu cho bài này.</p>";
  } else {
    htmlTaiLieu = '<ul class="danh-sach-tai-lieu">';
    for (const tl of bai.taiLieu) {
      htmlTaiLieu += `<li><a href="${tl.link}" target="_blank">📄 ${tl.ten}</a></li>`;
    }
    htmlTaiLieu += "</ul>";
  }

  // Nút bài trước / bài sau
  let htmlDieuHuong = "";
  if (chiSoBai > 0) {
    htmlDieuHuong += `<a class="nut-dieu-huong" href="bai-hoc.html?khoa=${kh.id}&bai=${chiSoBai - 1}">← Bài trước</a>`;
  } else {
    htmlDieuHuong += "<span></span>";
  }
  if (chiSoBai < kh.baiHoc.length - 1) {
    htmlDieuHuong += `<a class="nut-dieu-huong" href="bai-hoc.html?khoa=${kh.id}&bai=${chiSoBai + 1}">Bài sau →</a>`;
  }

  khung.innerHTML = `
    <h1>Bài ${chiSoBai + 1}: ${bai.ten}</h1>
    ${htmlVideo}
    <h2>Tài liệu</h2>
    ${htmlTaiLieu}
    <div class="dieu-huong">${htmlDieuHuong}</div>
  `;
}