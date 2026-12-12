async function capNhatMenu() {
  const lienKet = document.querySelector("#lien-ket-dang-nhap");
  if (!lienKet) {
    return;
  }

  const { data } = await db.auth.getSession();
  const phien = data.session;

  if (phien) {
    lienKet.textContent = "Đăng xuất (" + phien.user.email + ")";
    lienKet.href = "#";
    lienKet.addEventListener("click", async function (e) {
      e.preventDefault();
      await db.auth.signOut();
      window.location.reload();
    });
  }
}

capNhatMenu();