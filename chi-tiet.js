const thamSo = new URLSearchParams(window.location.search);
const id = Number(thamSo.get("id"));
const khung = document.querySelector("#chi-tiet");

async function taiChiTiet() {
  if (!id) {
    khung.innerHTML = "<p>Không tìm thấy khóa học này.</p>";
    return;
  }

  khung.innerHTML = "<p>Đang tải...</p>";

  const { data: kh, error } = await db
    .from("khoa_hoc")
    .select("*, bai_hoc(id, thu_tu, ten)")
    .eq("id", id)
    .order("thu_tu", { referencedTable: "bai_hoc" })
    .maybeSingle();

  if (error) {
    console.error(error);
    khung.innerHTML = "<p>Không tải được dữ liệu. Vui lòng thử lại.</p>";
    return;
  }

  if (!kh) {
    khung.innerHTML = "<p>Không tìm thấy khóa học này.</p>";
    return;
  }

  document.title = kh.ten + " - EduPlatform";

  let danhSachBai = "";
  for (let i = 0; i < kh.bai_hoc.length; i++) {
    danhSachBai += `
      <li>
        <a href="bai-hoc.html?khoa=${kh.id}&bai=${i}">
          Bài ${i + 1}: ${thoatHtml(kh.bai_hoc[i].ten)}
        </a>
      </li>`;
  }

  khung.innerHTML = `
    <div class="dau-trang-khoa-hoc">
      <div class="anh-bia-lon">📚</div>
      <div>
        <h1>${thoatHtml(kh.ten)}</h1>
        <p class="giang-vien">Giảng viên: ${thoatHtml(kh.giang_vien)}</p>
        <p>${thoatHtml(kh.mo_ta || "")}</p>
      </div>
    </div>

    <h2>Nội dung khóa học (${kh.bai_hoc.length} bài)</h2>
    <ul class="danh-sach-bai">${danhSachBai}</ul>
  `;
}

taiChiTiet();