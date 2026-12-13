async function capNhatMenu() {
  const lienKet = document.querySelector("#lien-ket-dang-nhap");
  if (!lienKet) {
    return;
  }

  const { data } = await db.auth.getSession();
  const phien = data.session;
  if (!phien) {
    return;
  }

  const { data: hoSo } = await db
    .from("profiles")
    .select("ho_ten, vai_tro")
    .eq("id", phien.user.id)
    .maybeSingle();

  const ten = hoSo ? hoSo.ho_ten : phien.user.email;

  lienKet.textContent = "Đăng xuất (" + ten + ")";
  lienKet.href = "#";
  lienKet.addEventListener("click", async function (e) {
    e.preventDefault();
    await db.auth.signOut();
    window.location.reload();
  });

  if (hoSo && (hoSo.vai_tro === "giang_vien" || hoSo.vai_tro === "admin")) {
    const lienKetQuanLy = document.createElement("a");
    lienKetQuanLy.href = "quan-ly.html";
    lienKetQuanLy.textContent = "Quản lý khóa học";
    lienKet.before(lienKetQuanLy);
  }
}

capNhatMenu();