function layVideoId(chuoi) {
  chuoi = (chuoi || "").trim();
  if (chuoi === "") {
    return "";
  }

  if (chuoi.length === 11 && !chuoi.includes(".")) {
    return chuoi;
  }

  try {
    const url = new URL(chuoi);

    if (url.hostname === "youtu.be") {
      return url.pathname.slice(1);
    }

    if (url.hostname.includes("youtube.com") && url.pathname === "/watch") {
      return url.searchParams.get("v") || "";
    }
  } catch (loi) {
    // Chuỗi không phải link hợp lệ: bỏ qua
  }

  return "";
}

const thamSo = new URLSearchParams(window.location.search);
const idKhoa = Number(thamSo.get("khoa"));
const chiSoBai = Number(thamSo.get("bai"));

const khung = document.querySelector("#bai-hoc");
const lienKetQuayLai = document.querySelector("#lien-ket-quay-lai");

async function taiBaiHoc() {
  khung.innerHTML = "<p>Đang tải...</p>";

  const { data: kh, error } = await db
    .from("khoa_hoc")
    .select("id, ten, bai_hoc(id, thu_tu, ten, video, tai_lieu(id, ten, link))")
    .eq("id", idKhoa)
    .order("thu_tu", { referencedTable: "bai_hoc" })
    .maybeSingle();

  if (error) {
    console.error(error);
    khung.innerHTML = "<p>Không tải được dữ liệu. Vui lòng thử lại.</p>";
    return;
  }

  const danhSachBai = kh ? kh.bai_hoc : [];
  const bai = danhSachBai[chiSoBai];

  if (!kh || !bai) {
    khung.innerHTML = "<p>Không tìm thấy bài học này.</p>";
    return;
  }

  document.title = bai.ten + " - " + kh.ten;
  lienKetQuayLai.href = `khoa-hoc.html?id=${kh.id}`;
  lienKetQuayLai.textContent = `← Quay lại ${kh.ten}`;

  const videoId = layVideoId(bai.video);
  let htmlVideo = "";
  if (videoId) {
    htmlVideo = `
      <div class="khung-video">
        <iframe src="https://www.youtube.com/embed/${videoId}"
                title="${bai.ten}" allowfullscreen></iframe>
      </div>`;
  } else {
    htmlVideo = `<div class="khung-video khung-video-trong">Chưa có video cho bài này</div>`;
  }

  let htmlTaiLieu = "";
  if (bai.tai_lieu.length === 0) {
    htmlTaiLieu = "<p>Chưa có tài liệu cho bài này.</p>";
  } else {
    htmlTaiLieu = '<ul class="danh-sach-tai-lieu">';
    for (const tl of bai.tai_lieu) {
      htmlTaiLieu += `<li><a href="${tl.link}" target="_blank">📄 ${tl.ten}</a></li>`;
    }
    htmlTaiLieu += "</ul>";
  }

  let htmlDieuHuong = "";
  if (chiSoBai > 0) {
    htmlDieuHuong += `<a class="nut-dieu-huong" href="bai-hoc.html?khoa=${kh.id}&bai=${chiSoBai - 1}">← Bài trước</a>`;
  } else {
    htmlDieuHuong += "<span></span>";
  }
  if (chiSoBai < danhSachBai.length - 1) {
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

taiBaiHoc();