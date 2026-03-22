// 1. DANH SÁCH SẢN PHẨM (Giữ nguyên toàn bộ nội dung cũ và bổ sung link)
const products = [
  { id: 1, name: "Combo Hot", price: -1, img: "https://lh3.googleusercontent.com/d/1FhVhXbEFF5Fc131t_rgh1Xrk8WfUhL0j", drive_url: "https://lh3.googleusercontent.com/pw/AL9nZEVv" },
  { id: 2, name: "Tuấn Anh Bùi", price: 0, img: "https://lh3.googleusercontent.com/d/1p1OrCHH55jz6Q6UVV8psiTdv8ZTyliBx", drive_url: "https://lh3.googleusercontent.com/pw/XJv3vN1" },
  { id: 3, name: "LEO Sang", price: 0, img: "https://lh3.googleusercontent.com/d/1DdOkxhYVLp9Z2FEXuXnsoKhHKY6UlbIr", drive_url: "https://lh3.googleusercontent.com/pw/L7j1Vv1" },
  { id: 4, name: "Combo say gex", price: 0, img: "https://lh3.googleusercontent.com/d/1g-M-JzjgBnbpQQikq2Lj1b6IqCscbXxo", drive_url: "https://lh3.googleusercontent.com/pw" },
  { id: 5, name: "Hoa Thành Quế36", price: -36000, img: "https://lh3.googleusercontent.com/d/1sATsXIpSgjcVoOMrLiX_bbIVPjzjp7oa", drive_url: "https://lh3.googleusercontent.com/pw/R7vV3N1" },
  { id: 6, name: "Khuẩn Lai", price: 0, img: "https://lh3.googleusercontent.com/d/1mkbALhP-xrGp7S4oWB111sfnBlxTDDKg", drive_url: "https://drive.google.com/open?id=123" },
  { id: 7, name: "Tam thái tử", price: 0, img: "https://lh3.googleusercontent.com/d/1CHq3EkVIQkFSMiN_f0OLC4ntWlcAP6ZU", drive_url: "https://drive.google.com/open?id=124" },
  { id: 8, name: "Sữa", price: 0, img: "https://lh3.googleusercontent.com/d/1upyQK9GxpCFA5d2JWHD5g6K2Ppd_Y8-q", drive_url: "https://drive.google.com/open?id=125" },
  { id: 9, name: "Dũng Black", price: 0, img: "https://lh3.googleusercontent.com/d/1gn3YP0S82ZamY7TYSNHZWp9VJOkg-0JD", drive_url: "https://drive.google.com/open?id=126" },
  { id: 10, name: "Combo say gex 2", price: 0, img: "https://lh3.googleusercontent.com/d/1LwCKWelB-NDFAQEBybtk77_JHRJ5m_pB", drive_url: "https://drive.google.com/open?id=127" },
  { id: 11, name: "Combo say gex 3", price: 0, img: "https://lh3.googleusercontent.com/d/1pU2ritsr74RGYUSDjP3C08oCBtgsjxxn", drive_url: "https://drive.google.com/open?id=128" },
  { id: 12, name: "Combo say gex 4", price: 0, img: "https://lh3.googleusercontent.com/d/1uGpnCxdrG-uSafdaszj08oABDhda53TV", drive_url: "https://drive.google.com/open?id=129" },
  { id: 13, name: "Combo say gex 5", price: 0, img: "https://lh3.googleusercontent.com/d/1J4igvbu8_C053jmA1CrTaOe-GvOojobq", drive_url: "https://drive.google.com/open?id=130" },
  { id: 14, name: "Felix Phan", price: 0, img: "https://lh3.googleusercontent.com/d/1hO_0Un40y5y0DRiT-NuA1cuOXdC17Gy7", drive_url: "https://drive.google.com/open?id=131" },
  { id: 15, name: "Banh", price: -1, img: "https://lh3.googleusercontent.com/d/12RtHY1A-ykGPF8PNu_D8d0N9_3TgI7tE", drive_url: "https://drive.google.com/open?id=132" },
  { id: 16, name: "LEO Sang ver 2", price: 150000, img: "https://lh3.googleusercontent.com/d/18fyM_USTsUo7VOMKHipdNLiAKF8DjMp7", drive_url: "https://drive.google.com/open?id=133" },
  { id: 17, name: "Lê ANSWER", price: 160000, img: "https://lh3.googleusercontent.com/d/150uOZcidWbU4iinuhoqiJBpN44RZXNup", drive_url: "https://drive.google.com/open?id=134" },
  { id: 18, name: "Mới đá xong", price: -1, img: "https://lh3.googleusercontent.com/d/11y7oJAsdlJpC_LyfiupIZVSgOUN5ZEqK" },
  { id: 19, name: "Felix bụng bự", price: 0, img: "https://lh3.googleusercontent.com/d/12aY8TdzGGUmPaq-Iya0EJK5NpkD_I2mx" },
  { id: 20, name: "Xúc Xích ngon", price: 0, img: "https://lh3.googleusercontent.com/d/12em_KBDX1BDVM6gBYcfnXvDYUdChUdCQ" },
  { id: 21, name: "My FC", price: -1, img: "https://lh3.googleusercontent.com/d/12s6m45UEA29idZaE16TO_YntpXp19-yS" },
  { id: 22, name: "Múa bale nè", price: 0, img: "https://lh3.googleusercontent.com/d/13oYEszJmcmLSdFCxKNYt8OTcZvFlflw2" },
  { id: 23, name: "Nhìn?", price: 0, img: "https://lh3.googleusercontent.com/d/16Z5B0dyzwEGGaEbXrFIe1isFmXFSrKR9" },
  { id: 24, name: "Thích hỏi k ?", price: 0, img: "https://lh3.googleusercontent.com/d/178oPQsZ0SCmMHc8tf2c_UN8dja2fsSFh" },
  { id: 25, name: "20/10", price: -1, img: "https://lh3.googleusercontent.com/d/17hzDr2e_CS4Bk70OeWXykwM7Z8FEeILy" },
  { id: 26, name: "20/10", price: -1, img: "https://lh3.googleusercontent.com/d/17ue7fa2nVh8WtkkOM1gyXXtHVL6jaofD" },
  { id: 27, name: "HÀ MI", price: -1, img: "https://lh3.googleusercontent.com/d/19qgcMdSpssxspFeSNOrLFkwUxXawXUH1" },
  { id: 28, name: "Trui Thấn", price: -1, img: "https://lh3.googleusercontent.com/d/1B8YiiJ_teOKEl8NhsWrtlDQExvfPPtKj" },
  { id: 29, name: "Đội nhảy", price: -1, img: "https://lh3.googleusercontent.com/d/1BciWNgh97Y0W2jj1oOSa3PhSCtpN1BtC" },
  { id: 30, name: "làm gì rặng dữ z", price: 0, img: "https://lh3.googleusercontent.com/d/1CQkBezCB-p57y8MQeNRSADzq4jWrZUov" },
  { id: 31, name: "Trui Thấn 2", price: -1, img: "https://lh3.googleusercontent.com/d/1DJoIQuyLbmmvlxzjbLEfW3w4yqoUi05h" },
  { id: 32, name: "Đi coi đá banh", price: -1, img: "https://lh3.googleusercontent.com/d/1HTVmEIy6gAtAxesnulG6et8vR6PlgUqU" },
  { id: 33, name: "Nhìn? 2",price: 0, img: "https://lh3.googleusercontent.com/d/1IGkupeaVuRpIHO7YH2PwsYRfpgAxYdPe" },
  { id: 34, name: "Giao thừa", price: -1, img: "https://lh3.googleusercontent.com/d/1IOH8qQXt_zs4eQpe2lcWeGpWyj9cgP6J" },
  { id: 35, name: "Chỉ ai z", price: -1, img: "https://lh3.googleusercontent.com/d/1JNb31wzqbL9QygUkfP3Bt-r9-jPCUeSK" },
  { id: 36, name: "Khiêm và 36", price: 0, img: "https://lh3.googleusercontent.com/d/1JPWmLBjoGMXYlCzEHjRlqv_JFcW6zRFP" },
  { id: 37, name: "Đi chơi với lớp", price: -1, img: "https://lh3.googleusercontent.com/d/1L4Hba6Kab4buo12Q3krzXBP-yURsSMlL" },
  { id: 38, name: "Đi tiếp nè", price: -1, img: "https://lh3.googleusercontent.com/d/1L9oaKSggLoJdBpqX-m8SFh6HgyCHSRdE" },
  { id: 39, name: "Mệt quá ngủ", price: -1, img: "https://lh3.googleusercontent.com/d/1N2W1IKuD6AFMJugvICajPA9xRL5rBzjf" },
  { id: 40, name: "beta?", price: 0, img: "https://lh3.googleusercontent.com/d/1NbFJvanWIETTj5LgJIXrKveuLAY42KQx" },
  { id: 41, name: "ĐI tham quan", price: -1, img: "https://lh3.googleusercontent.com/d/1OS_L8sB9zUKeyAqzrAuzMWyxTjWYCgKo" },
  { id: 42, name: "Khiêm nè", price: 0, img: "https://lh3.googleusercontent.com/d/1PZC3oHZTlrp2I_UfkGBDFhbGq6Y8rMYe" },
  { id: 43, name: "Trả đth chưa ?", price: 0, img: "https://lh3.googleusercontent.com/d/1QL_x7-0qlro1gCE0SbO8NQc2eEL2dPWV" },
  { id: 44, name: "Khiêm and Bảo", price: 0, img: "https://lh3.googleusercontent.com/d/1SrpLl2Qj3RhBqyLWgqL_GNzPeS7DRbyZ" },
  { id: 45, name: "Sản phẩm 45", price: 0, img: "https://lh3.googleusercontent.com/d/1TnULonpEr7PgsFKtndfKG7G_NrY123t1" },
  { id: 46, name: "Sản phẩm 46", price: -1, img: "https://lh3.googleusercontent.com/d/1VddNTH223_VJcFGbAD1uTzvoiiywijDy" },
  { id: 47, name: "Sản phẩm 47", price: 0, img: "https://lh3.googleusercontent.com/d/1WUjgu8dUZ7fgzkEkDTyodrprUzhdEJi6" },
  { id: 48, name: "Sản phẩm 48", price: -1, img: "https://lh3.googleusercontent.com/d/1WyG9FFqjzanxuwD7ETXzBIJIHliDFfCE" },
  { id: 49, name: "Sản phẩm 49", price: -1, img: "https://lh3.googleusercontent.com/d/1X0QvgwaG6fiCDBDM0ZGrVEe2sCINwwyk" },
  { id: 50, name: "Sản phẩm 50", price: 0, img: "https://lh3.googleusercontent.com/d/1XEHQrtJg8EVpkKYqKexmkGk97UZ06UeM" },
  { id: 51, name: "Sản phẩm 51", price: -1, img: "https://lh3.googleusercontent.com/d/1YOubjvjTtq2wuPrkL2VVmHjC8rbyAr-h" },
  { id: 52, name: "Sản phẩm 52", price: -1, img: "https://lh3.googleusercontent.com/d/1ZPif-5sQyrRs807RLDxp48zw9vWfprC8" },
  { id: 53, name: "Sản phẩm 53", price: -1, img: "https://lh3.googleusercontent.com/d/1ZbTgsj-L7-03PvH3eU-8c3AMLR0tD4Yn" },
  { id: 54, name: "Sản phẩm 54", price: 0, img: "https://lh3.googleusercontent.com/d/1aT2JvKpmFlFTPsBrhA_VxZghd94YIox8" },
  { id: 55, name: "Sản phẩm 55", price: -1, img: "https://lh3.googleusercontent.com/d/1bzbJrD4cyG8d_0V4w7rVHPVzJuwz6FTv" },
  { id: 56, name: "Sản phẩm 56", price: 0, img: "https://lh3.googleusercontent.com/d/1dSZ9giueXV1X-EaXEjRFL8cgjXaCqm7B" },
  { id: 57, name: "Sản phẩm 57", price: 0, img: "https://lh3.googleusercontent.com/d/1hFFnbUsnStdXmi-X9-tKVgwMFYHHPfGS" },
  { id: 58, name: "Sản phẩm 58", price: 0, img: "https://lh3.googleusercontent.com/d/1hTI9AqG9sphuouwPyYXPU8Iz1MtuU2Wz" },
  { id: 59, name: "Sản phẩm 59", price: -1, img: "https://lh3.googleusercontent.com/d/1i8Hl76YlUt_DX-aMp9YKD4AeDOrv6ngt" },
  { id: 60, name: "Sản phẩm 60", price: -1, img: "https://lh3.googleusercontent.com/d/1iUk9tEbo2dJ8tpI-qUefhNpRNhk3xA2M" },
  { id: 61, name: "Sản phẩm 61", price: -1, img: "https://lh3.googleusercontent.com/d/1jPHR3BVnrHsQE4Irn_loYx_WrkYK5LzJ" },
  { id: 62, name: "Sản phẩm 62", price: -1, img: "https://lh3.googleusercontent.com/d/1kNrOTBUXHP12tTnHbSE_suMwh_1Rt9xN" },
  { id: 63, name: "Sản phẩm 63", price: -1, img: "https://lh3.googleusercontent.com/d/1mxgA_gacjc6Pv1UpxbMg3LOTm2eO50Nn" },
  { id: 64, name: "Sản phẩm 64", price: -1, img: "https://lh3.googleusercontent.com/d/1n-UwNa3SJNlS2axEn3qlRDaCslR9dQa-" },
  { id: 65, name: "Sản phẩm 65", price: -1, img: "https://lh3.googleusercontent.com/d/1n62oEnZ8VEICVYe69SBuFIfNuPCYWPR6" },
  { id: 66, name: "Sản phẩm 66", price: 0, img: "https://lh3.googleusercontent.com/d/1r1WWl7zWbOK-5ANMSEJ39M2AMD4T7f7i" },
  { id: 67, name: "Sản phẩm 67", price: -1, img: "https://lh3.googleusercontent.com/d/1sNbULoNmyhapnUlTj_dk2Uef-H6jhlVf" },
  { id: 68, name: "Sản phẩm 68", price: -1, img: "https://lh3.googleusercontent.com/d/1tpCz6qm5aLGM4ADnc01duFO7Ji-lYI_u" },
  { id: 69, name: "Sản phẩm 69", price: -1, img: "https://lh3.googleusercontent.com/d/1u5T23HhO-5528VNFhOhgCYcrQH4tk0zU" },
  { id: 70, name: "Sản phẩm 70", price: -1, img: "https://lh3.googleusercontent.com/d/1ultRJmxu5JqF_6A4RnaTaMNi-wxz_Gry" },
  { id: 71, name: "Sản phẩm 71", price: -1, img: "https://lh3.googleusercontent.com/d/1w-LH1r09MhqSZh7ngNX-uNo2KiTIHqSX" },
  { id: 72, name: "Sản phẩm 72", price: -1, img: "https://lh3.googleusercontent.com/d/1w0kXnDowryBTB7QemFYW6VDh8-7rpqYc" },
  { id: 73, name: "Vua Về nhì", price: -1, img: "https://lh3.googleusercontent.com/d/1wdxVOCvWjuEQwLal2fTDD9iWZzj5XRHn" },
  { id: 74, name: "Hải Dưới", price: 0, img: "https://lh3.googleusercontent.com/d/1xYFa6Pjat-kPjU5z32did0VcMNi1JFp5" },
  { id: 75, name: "Nam Đao ", price: 0, img: "https://lh3.googleusercontent.com/d/1y57Ek_DMgGojedjdPVFmesKiwMJ3bWdb" }
];

let cart = [];
let orderHistory = JSON.parse(localStorage.getItem('shop_history')) || [];

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  // Hỗ trợ Enter
  document.getElementById("age").addEventListener("keypress", (e) => { if(e.key === "Enter") checkAge(); });
  document.getElementById("pass").addEventListener("keypress", (e) => { if(e.key === "Enter") checkPass(); });
  document.getElementById("name").addEventListener("keypress", (e) => { if(e.key === "Enter") checkout(); });
});

function formatMoney(amount) {
  if (amount === -1) {
    // Hiệu ứng chữ Vô Giá màu vàng kim loang lổ (Glow Gold)
    return `<span style="
      background: linear-gradient(45deg, #FFD700, #FF8C00);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1px;
      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));
    ">✨ Vô Giá ✨</span>`;
  }
  if (amount === 0) return "<span class='free-badge'>FREE 🔥</span>";
  return amount.toLocaleString('vi-VN') + "đ";
}

// Cập nhật hàm render để thêm sự kiện onclick vào ảnh
function renderProducts() {
  const container = document.getElementById("products-grid");
  if (!container) return;
  container.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="img-box">
        <img src="${p.img}" onclick="zoomImage('${p.img}')" onerror="this.src='https://placehold.co/400x500?text=11B6'">
      </div>
      <div class="p-info">
        <h3>${p.name}</h3>
        <p class="price">${formatMoney(p.price)}</p>
        <button onclick="addToCart(${p.id})" class="add-btn">Thêm vào giỏ</button>
      </div>
    </div>
  `).join("");
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  const exist = cart.find(x => x.id === id);
  if (exist) exist.quantity++;
  else cart.push({ ...p, quantity: 1 });
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cart");
  list.innerHTML = cart.map((item, index) => `
    <li class="cart-item">
      <span class="item-name">${item.name}</span>
      <div class="item-qty">
        <button onclick="changeQty(${index}, -1)">-</button>
        <span>${item.quantity}</span>
        <button onclick="changeQty(${index}, 1)">+</button>
      </div>
    </li>
  `).join("");
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  document.getElementById("total").innerText = total.toLocaleString('vi-VN') + "đ";
  document.getElementById("cart-count").innerText = cart.length;
}

function changeQty(index, delta) {
  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) cart.splice(index, 1);
  renderCart();
}

function checkout() {
  const nameInput = document.getElementById("name");
  const name = nameInput.value.trim();
  if (!name || cart.length === 0) return alert("Nhập tên và chọn món đi bạn ey!");

  const sum = cart.reduce((a, b) => a + (b.price * b.quantity), 0);
  const order = {
    customer: name,
    items: cart.map(i => `${i.name} (x${i.quantity})`).join(", "),
    total: sum.toLocaleString('vi-VN') + "đ",
    time: new Date().toLocaleString('vi-VN')
  };

  orderHistory.unshift(order);
  localStorage.setItem('shop_history', JSON.stringify(orderHistory));

  document.getElementById("modal-customer").innerText = `Người mua: ${name} | Tổng: ${sum.toLocaleString('vi-VN')}đ`;
  document.getElementById("modal-links").innerHTML = cart.map(i => `
    <li><span>${i.name}</span> <a href="${i.drive_url}" target="_blank">🔗 Tải ảnh</a></li>
  `).join("");

  document.getElementById("checkout-modal").style.display = "flex";
  cart = []; nameInput.value = ""; renderCart();
}

function toggleHistory() {
  const tbody = document.getElementById("history-body");
  tbody.innerHTML = orderHistory.map(o => `
    <tr><td><b>${o.customer}</b></td><td>${o.items}</td><td class="text-pink">${o.total}</td><td style="font-size:11px">${o.time}</td></tr>
  `).join("");
  document.getElementById("history-modal").style.display = "flex";
}

function checkAge() {
  if (Number(document.getElementById("age").value) >= 16) {
    document.getElementById("pass-section").style.display = "block";
    document.getElementById("pass").focus();
  } else document.getElementById("warning").innerText = "⚠️ Cần trên 16 tuổi nhé!";
}

function checkPass() {
  if (document.getElementById("pass").value === "11B06") {
    document.getElementById("age-gate").style.display = "none";
    document.getElementById("main-web").style.display = "block";
  } else alert("Sai mật khẩu rồi!");
}

function closeModal() { document.getElementById("checkout-modal").style.display = "none"; }
function closeHistory() { document.getElementById("history-modal").style.display = "none"; }

// CHỨC NĂNG THÊM MỚI: PHÓNG TO ẢNH
function zoomImage(src) {
  const modal = document.getElementById("image-modal");
  const zoomedImg = document.getElementById("img-zoomed");
  if (modal && zoomedImg) {
    zoomedImg.src = src;
    modal.style.display = "flex";
  }
}

function closeImage() {
  const modal = document.getElementById("image-modal");
  if (modal) modal.style.display = "none";
}