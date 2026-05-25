// ====================================
// INISIALISASI KERANJANG
// ====================================
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const preorderCharge = 2500;

// ====================================
// RENDER CART
// ====================================
function renderCart(){
    let html = "";
    let total = 0;

    if(cart.length === 0){
        html = `<h2 style="font-family:'Noto Serif',serif; color:#725A39;">Keranjang kosong</h2>`;
        document.getElementById("cart-list").innerHTML = html;
        document.getElementById("total").innerHTML = "Rp 0";
        return;
    }

    cart.forEach((item,index) => {
        const productSubtotal = item.price * item.qty;
        const chargeTotal = preorderCharge * item.qty;
        const subtotal = productSubtotal + chargeTotal;
        total += subtotal;

        html += `
        <div class="product-card">
            <img src="http://localhost:3000/uploads/${item.image}" alt="${item.name}">
            <div class="product-detail">
                <h3>${item.name}</h3>
                <p>Harga : Rp ${item.price}</p>
                <p>Pre Order Charge : Rp ${preorderCharge}</p>
                <div style="display:flex; align-items:center; gap:15px; margin-top:15px; margin-bottom:15px;">
                    <button onclick="decreaseQty(${index})" style="width:35px; height:35px; border-radius:8px; background:#725A39; color:white; font-size:18px;">-</button>
                    <span class="qty">${item.qty}</span>
                    <button onclick="increaseQty(${index})" style="width:35px; height:35px; border-radius:8px; background:#725A39; color:white; font-size:18px;">+</button>
                </div>
                <p><span>Subtotal :</span> Rp ${subtotal}</p>
                <button onclick="removeItem(${index})" style="margin-top:15px; padding:10px 18px; border-radius:10px; background:red; color:white;">Hapus Produk</button>
            </div>
        </div>
        `;
    });

    document.getElementById("cart-list").innerHTML = html;
    document.getElementById("total").innerHTML = "Rp " + total;
}

// ====================================
// FUNGSI MANIPULASI ITEM
// ====================================
function increaseQty(index){
    cart[index].qty++;
    saveCart();
}

function decreaseQty(index){
    if(cart[index].qty > 1){
        cart[index].qty--;
    }
    saveCart();
}

function removeItem(index){
    cart.splice(index,1);
    saveCart();
}

function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

// ====================================
// CHECKOUT & MIDTRANS SNAP INTEGRATION
// ====================================
async function checkout(){
    const customer_name = document.getElementById("customer_name").value;
    const phone = document.getElementById("phone").value;
    const city = document.getElementById("city").value;
    const address = document.getElementById("address").value;

    if(!customer_name || !phone || !city || !address){
        alert("Lengkapi data checkout");
        return;
    }

    let total = 0;
    cart.forEach(item => {
        total += (item.price * item.qty) + (preorderCharge * item.qty);
    });

    try {
        // HANYA ADA SATU FETCH DI SINI
        const response = await fetch("http://localhost:3000/api/save-order", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                user_id: 1, 
                customer_name,
                phone,
                city,
                address,
                total,
                payment_method: "midtrans",
                payment_status: "unpaid", 
                order_status: "pending",
                order_code: "ORD-" + new Date().getTime(),
                items: cart
            })
        });

        const result = await response.json();

        // VALIDASI TOKEN DARI SERVER
        if(result.success && result.token){
            window.snap.pay(result.token, {
                onSuccess: function(transactionResult){
                    alert("Pembayaran berhasil! Menunggu verifikasi server.");
                    localStorage.removeItem("cart");
                    window.location.href = "menu.html"; 
                },
                onPending: function(transactionResult){
                    alert("Silakan selesaikan pembayaran Anda.");
                    localStorage.removeItem("cart");
                    window.location.href = "menu.html";
                },
                onError: function(transactionResult){
                    alert("Pembayaran gagal diproses.");
                },
                onClose: function(){
                    alert("Anda menutup jendela sebelum menyelesaikan pembayaran.");
                }
            });
        } else {
            alert("Gagal mendapatkan akses pembayaran dari server.");
            console.log(result);
        }

    } catch(error) {
        console.log("Server Error:", error);
        alert("Terjadi kesalahan pada jaringan server.");
    }
}

// ====================================
// RENDER SAAT HALAMAN DIMUAT
// ====================================
renderCart();