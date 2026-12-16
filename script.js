const danhSach = document.querySelector("#danh-sach-khoa-hoc");

function hienThiThe(kh) {
  const the = document.createElement("a");
  the.className = "the-khoa-hoc";
  the.href = `khoa-hoc.html?id=${kh.id}`;
  the.innerHTML = `
    <div class="anh-bia">📚</div>
    <div class="thong-tin">
      <h3>${thoatHtml(kh.ten)}</h3>
      <p>Giảng viên: ${thoatHtml(kh.giang_vien)}</p>
      <p>${thoatHtml(kh.mo_ta || "")}</p>
    </div>
  `;
  danhSach.appendChild(the);
}

async function taiKhoaHoc() {
  danhSach.innerHTML = "<p>Đang tải...</p>";

  const { data, error } = await db
    .from("khoa_hoc")
    .select("*")
    .order("id");

  if (error) {
    console.error(error);
    danhSach.innerHTML = "<p>Không tải được dữ liệu. Vui lòng thử lại.</p>";
    return;
  }

  danhSach.innerHTML = "";
  for (const kh of data) {
    hienThiThe(kh);
  }
}

taiKhoaHoc();