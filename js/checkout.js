(function () {
    var d = document, f = d.getElementById("coForm"), list = d.getElementById("coItems"), msg = d.getElementById("coMsg");
    function read() { try { return JSON.parse(localStorage.getItem("rusticCart") || "[]"); } catch (e) { return []; } }
    var cart = read();
    function label(c) { return c.name + (c.opt ? " (" + c.opt + ")" : "") + (c.design ? " - " + c.design : ""); }
    function total() { return cart.reduce(function (t, c) { return t + (+c.price || 0); }, 0); }
    function draw() {
        list.innerHTML = "";
        cart.forEach(function (c, i) {
            var li = d.createElement("li"), s = d.createElement("span"), b = d.createElement("button");
            s.textContent = label(c) + " : " + (c.price ? "RM" + c.price : "price to be confirmed");
            b.type = "button"; b.textContent = "Remove";
            b.onclick = function () { cart.splice(i, 1); try { localStorage.setItem("rusticCart", JSON.stringify(cart)); } catch (e) { } draw(); };
            li.appendChild(s); li.appendChild(b); list.appendChild(li);
        });
        d.getElementById("coTotal").textContent = cart.length ? "Estimated total: RM" + total().toFixed(2) + " (excludes transport)" : "Your cart is empty. You can still order a fully custom design below.";
    }
    var row = d.getElementById("bankRow"), demo = d.getElementById("payDemo");
    f.elements.pay.onchange = function () { row.style.display = this.value === "Bank transfer" ? "block" : "none"; };
    function payment() { var p = f.elements.pay.value; return p === "Bank transfer" ? p + " (" + f.elements.bank.value + ")" : p; }
    function showDemo(method, no) {
        demo.style.display = "none";
        if (method === "Cash on pickup") return;
        var box = method === "DuitNow QR" ? '<img src="images/my-qr.jpg" alt="Payment QR code" style="display:block;width:220px;max-width:100%;margin:10px auto">' : '<p>Account number: DEMO ONLY</p>';
        demo.innerHTML = '<p><strong></strong></p>' + box + '<p>Demo for coursework. Do not make any payment.</p>';
        demo.querySelector("strong").textContent = method + " - " + no;
        demo.style.display = "block";
    }
    f.onsubmit = function (e) {
        e.preventDefault();
        var v = function (n) { return f.elements[n].value.trim(); }, url = (window.RUSTIC_CFG || {}).endpoint;
        if (!cart.length && !v("design")) { msg.textContent = "Add an item or describe your custom design."; return; }
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("email"))) { msg.textContent = "Please enter a valid email."; return; }
        if (!url) { msg.textContent = "Online ordering is not switched on yet, so your order was not sent."; return; }
        var no = "TR" + Date.now().toString().slice(-8), btn = f.querySelector("[type=submit]");
        var method = payment(); demo.style.display = "none";
        btn.disabled = true; msg.textContent = "Sending...";
        fetch(url, { method: "POST", body: JSON.stringify({ type: "ORDER " + no, name: v("name"), phone: v("phone"), email: v("email"), eventdate: v("eventdate"), venue: v("venue"), budget: "RM" + total().toFixed(2), theme: v("c1") + " / " + v("c2"), message: cart.map(label).join("; ") + " | Design: " + v("design"), services: "Payment: " + method, page: "checkout" }) })
            .then(function (r) { return r.json(); })
            .then(function (r) { if (!r.ok) throw 0; cart = []; try { localStorage.removeItem("rusticCart"); } catch (x) { } f.reset(); row.style.display = "none"; showDemo(method, no); draw(); msg.textContent = "Order " + no + " received." + (r.mailed ? " A confirmation email has been sent." : " We could not send a confirmation email, so please keep this order number."); btn.disabled = false; })
            .catch(function () { msg.textContent = "We could not confirm your order. Please try again."; btn.disabled = false; });
    };
    draw();
})();
