(function () {
    var f = document.getElementById("fbForm"), msg = document.getElementById("fbMsg");
    var slider = document.getElementById("slider"), pos = 0, timer = null;
    function show(step) {
        var s = slider.querySelectorAll(".slide"); if (!s.length) return;
        pos = (pos + step + s.length) % s.length;
        Array.prototype.forEach.call(s, function (x, n) { x.className = "slide" + (n === pos ? " on" : ""); });
    }
    function stars(el, k) {
        var gold = document.createElement("span"), grey = document.createElement("span");
        gold.textContent = "\u2605".repeat(k); gold.style.color = "#d4a017";
        grey.textContent = "\u2605".repeat(5 - k); grey.style.color = "#c9c4bb";
        el.appendChild(gold); el.appendChild(grey); el.setAttribute("aria-label", k + " out of 5 stars");
    }
    function average(items) {
        var box = document.getElementById("fbAvg");
        if (!box) { box = document.createElement("p"); box.id = "fbAvg"; slider.parentNode.insertBefore(box, slider); }
        var a = items.reduce(function (t, x) { return t + (+x.rating || 0); }, 0) / items.length;
        box.textContent = ""; stars(box, Math.max(0, Math.min(5, Math.round(a))));
        box.removeAttribute("aria-label");
        box.appendChild(document.createTextNode(" " + a.toFixed(1) + " / 5 from " + items.length + " recent review" + (items.length > 1 ? "s" : "")));
    }
    function load() {
        var url = (window.RUSTIC_CFG || {}).endpoint; if (!url) return;
        fetch(url).then(function (r) { return r.json(); }).then(function (r) {
            if (!r.feedback || !r.feedback.length) return;
            slider.innerHTML = "";
            average(r.feedback);
            r.feedback.forEach(function (x) {
                var q = document.createElement("blockquote"), s = document.createElement("p"), m = document.createElement("p"), n = document.createElement("p"), k = Math.max(0, Math.min(5, x.rating || 0));
                q.className = "slide"; stars(s, k); m.textContent = x.message; n.textContent = x.name; n.style.fontWeight = "bold";
                q.appendChild(n); q.appendChild(s); q.appendChild(m); slider.appendChild(q);
            });
            document.getElementById("sprev").onclick = function () { show(-1); };
            document.getElementById("snext").onclick = function () { show(1); };
            pos = 0; show(0); clearInterval(timer); timer = setInterval(function () { show(1); }, 5000);
        }).catch(function () { });
    }
    load();
    f.onsubmit = function (e) {
        e.preventDefault();
        var url = (window.RUSTIC_CFG || {}).endpoint, btn = f.querySelector("[type=submit]");
        var name = f.elements.name.value.trim(), text = f.elements.message.value.trim();
        if (!name || !text) { msg.textContent = "Please enter your name and feedback."; return; }
        if (!f.elements.rating.value) { msg.textContent = "Please choose a star rating."; return; }
        if (!url) { msg.textContent = "Feedback is not switched on yet, so it was not sent."; return; }
        btn.disabled = true; msg.textContent = "Sending...";
        fetch(url, { method: "POST", body: JSON.stringify({ type: "FEEDBACK", name: name, rating: f.elements.rating.value, message: text, page: "testimonials" }) })
            .then(function (r) { return r.json(); })
            .then(function (r) { if (!r.ok) throw 0; load(); f.reset(); f.elements.rating.value = ""; Array.prototype.forEach.call(document.querySelectorAll("#stars button"), function (x) { x.className = ""; }); msg.textContent = "Thank you, your feedback will appear after our team approves it."; btn.disabled = false; })
            .catch(function () { msg.textContent = "We could not send your feedback. Please try again."; btn.disabled = false; });
    };
})();
