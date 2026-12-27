
(function () {
    var d = document, $ = function (i) { return d.getElementById(i); }, all = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
    d.documentElement.className += " js";
    var WANUM = "60134817198";

    var top = d.createElement("button"); top.id = "toTop"; top.type = "button"; top.innerHTML = "Top"; d.body.appendChild(top);
    top.onclick = function () { window.scrollTo({ top: 0, behavior: "smooth" }); };
    window.onscroll = function () { var h = d.documentElement, p = h.scrollTop / (h.scrollHeight - h.clientHeight) * 100; $("progress").style.width = p + "%"; top.style.display = h.scrollTop > 400 ? "block" : "none"; };    // 2. mobile menu
    if ($("menubtn")) $("menubtn").onclick = function () { $("menu").classList.toggle("open"); };
  
    (function () {
        var c = $("carousel"); if (!c) return; var f = all(".face", c), n = f.length, st = 360 / n, a = 0, t = null, r = Math.round(110 / Math.tan(Math.PI / n)) + 40;
        f.forEach(function (x, i) { x.style.transform = "rotateY(" + i * st + "deg) translateZ(" + r + "px)"; });
        function show() { c.style.transform = "translateZ(-" + r + "px) rotateY(" + a + "deg)"; }
        function go(k) { a -= k * st; show(); } function play() { stop(); t = setInterval(function () { go(1); }, 3500); } function stop() { if (t) { clearInterval(t); t = null; } }
        $("next").onclick = function () { go(1); play(); }; $("prev").onclick = function () { go(-1); play(); };
        c.parentNode.onmouseover = stop; c.parentNode.onmouseout = play; show(); play();
    })();
    
    all("[data-count]").forEach(function (e) { var end = +e.getAttribute("data-count"), i = 0, t = setInterval(function () { i = Math.min(end, i + Math.ceil(end / 28)); e.innerHTML = i; if (i >= end) clearInterval(t); }, 70); });
    
    var grid = $("grid");
    function items() { return all(".item", grid); }
    function apply() {
        var q = ($("q") || { value: "" }).value.toLowerCase(), f = (d.querySelector(".tab.on") || { getAttribute: function () { return "all"; } }).getAttribute("data-f"), n = 0;
        items().forEach(function (e) { var ok = (f === "all" || e.getAttribute("data-cat") === f) && e.getAttribute("data-name").toLowerCase().indexOf(q) > -1; if (ok) { e.classList.remove("hide"); } else { e.classList.add("hide"); } if (ok) n++; });
        if ($("count")) $("count").innerHTML = n + " items shown";
    }
    if (grid) {
        all(".collection-card").forEach(function (card) { card.onclick = function (e) { e.preventDefault(); var f = card.getAttribute("data-collection"), tab = d.querySelector('.tab[data-f="' + f + '"]'); if (tab) { all(".tab").forEach(function (x) { x.className = "tab"; }); tab.className = "tab on"; if ($("q")) $("q").value = ""; apply(); d.getElementById("catalogue-items").scrollIntoView({ behavior: "smooth" }); } }; }); if ($("q")) $("q").oninput = apply; if ($("clearFilters")) $("clearFilters").onclick = function () { if ($("q")) $("q").value = ""; if ($("sort")) $("sort").value = ""; apply(); };
        if ($("sort")) $("sort").onchange = function () {
            var v = this.value, a = items(); a.sort(function (x, y) {
                var px = +x.getAttribute("data-price"), py = +y.getAttribute("data-price");
                if (v === "az") return x.getAttribute("data-name") < y.getAttribute("data-name") ? -1 : 1; if (v === "lo") return (px || 1e9) - (py || 1e9); if (v === "hi") return py - px; return 0;
            });
            if (v) a.forEach(function (e) { grid.appendChild(e); });
        };
        all(".tab").forEach(function (b) { b.onclick = function () { all(".tab").forEach(function (x) { x.className = "tab"; }); b.className = "tab on"; apply(); }; }); apply();
    }
    
    if (d.querySelector(".thumbs") && !grid) all(".tab").forEach(function (b) {
        b.onclick = function () {
            all(".tab").forEach(function (x) { x.className = "tab"; }); b.className = "tab on"; var f = b.getAttribute("data-f");
            all(".thumbs a").forEach(function (a) { a.className = (f === "all" || a.getAttribute("data-cat") === f) ? "zoom" : "zoom hide"; });
        };
    });

   
    (function () { var grid = document.getElementById("productGrid"); if (!grid) return; var cards = Array.prototype.slice.call(grid.querySelectorAll(".product-card")); var search = document.getElementById("productSearch"), price = document.getElementById("priceFilter"), sort = document.getElementById("sortProducts"), per = document.getElementById("perPage"), count = document.getElementById("productCount"), clear = document.getElementById("clearProductFilters"); function update() { var q = (search.value || "").toLowerCase(), pf = price.value, visible = []; cards.forEach(function (c) { var n = (c.getAttribute("data-name") || "").toLowerCase(), p = parseFloat(c.getAttribute("data-price") || ""), ok = n.indexOf(q) !== -1; if (pf === "under400") ok = ok && p < 400; if (pf === "400-600") ok = ok && p >= 400 && p <= 600; if (pf === "600plus") ok = ok && p > 600; if (pf === "ask") ok = ok && (!p || isNaN(p)); c.style.display = ok ? "" : "none"; if (ok) visible.push(c); }); var mode = sort.value; visible.sort(function (a, b) { var pa = parseFloat(a.getAttribute("data-price") || "999999"), pb = parseFloat(b.getAttribute("data-price") || "999999"); if (mode === "low") return pa - pb; if (mode === "high") return pb - pa; if (mode === "name") return (a.getAttribute("data-name") || "").localeCompare(b.getAttribute("data-name") || ""); return cards.indexOf(a) - cards.indexOf(b); }); visible.forEach(function (c) { grid.appendChild(c); }); var lim = per.value === "All" ? visible.length : parseInt(per.value, 10); visible.forEach(function (c, i) { c.style.display = i < lim ? "" : "none"; }); count.innerHTML = visible.length + " items"; } [search, price, sort, per].forEach(function (el) { if (el) el.addEventListener(el.tagName === "INPUT" ? "input" : "change", update); }); if (clear) clear.onclick = function () { search.value = ""; price.value = ""; sort.value = "default"; per.value = "6"; update(); }; update(); })();

    
    all(".package-designs").forEach(function (box) {
        var card = box.closest ? box.closest(".item") : box.parentNode, opts = all(".design-option", box);
        opts.forEach(function (btn) {
            btn.onclick = function () {
                opts.forEach(function (x) { x.classList.remove("selected"); x.setAttribute("aria-pressed", "false"); });
                btn.classList.add("selected"); btn.setAttribute("aria-pressed", "true");
                var main = card.querySelector(".package-main-image"), img = main.querySelector("img"), src = btn.getAttribute("data-image"), alt = btn.getAttribute("data-alt");
                main.href = src; img.src = src; img.alt = card.getAttribute("data-name") + " - " + alt;
                box.querySelector(".selected-design").innerHTML = "Selected: " + btn.querySelector("span").innerHTML;
            };
        });
    });
    
    function optPrice(s, it) { var o = s && s.selectedOptions && s.selectedOptions[0], p = o && o.getAttribute("data-price"); return (p !== null && p !== undefined && p !== "") ? +p : +it.getAttribute("data-price"); }
    var cart = []; try { cart = JSON.parse(localStorage.getItem("rusticCart") || "[]"); } catch (e) { }
    var bb = d.createElement("button"), bp = d.createElement("div"); bb.id = "basketbtn"; bb.type = "button"; bp.id = "basket"; d.body.appendChild(bp); d.body.appendChild(bb);
    function save() { try { localStorage.setItem("rusticCart", JSON.stringify(cart)); } catch (e) { } }
    function draw() {
        bb.innerHTML = "Cart (" + cart.length + ")"; var tot = 0, h = "<h3>Your cart</h3>";
        if (!cart.length) h += "<p>Nothing yet. Press + on any design.</p>"; else {
            h += "<ul>"; cart.forEach(function (c, i) { tot += c.price; h += "<li><span>" + c.name + (c.opt ? " (" + c.opt + ")" : "") + (c.design ? " — " + c.design : "") + "</span><span>" + (c.price ? "RM" + c.price : "ask") + " <button type='button' data-i='" + i + "'>x</button></span></li>"; });
            h += "</ul><p><strong>Total: RM" + tot.toFixed(2) + "</strong><br/><small>Excludes transport and items priced on request.</small></p><div class='bk-actions'><a href='checkout.html'>Checkout</a><button type='button' id='clr'>Clear cart</button></div>";
        }
        bp.innerHTML = h;
        all("button[data-i]", bp).forEach(function (b) { b.onclick = function () { cart.splice(+b.getAttribute("data-i"), 1); save(); draw(); }; });
        if ($("send")) $("send").onclick = function () { var m = "Hi The Rustic, I would like to enquire about:%0A"; cart.forEach(function (c) { m += "- " + c.name + (c.opt ? " (" + c.opt + ")" : "") + (c.design ? " — " + c.design : "") + "%0A"; }); m += "Event date: %0AVenue: "; window.open("https://wa.me/" + WANUM + "?text=" + m, "_blank"); };
        if ($("clr")) $("clr").onclick = function () { cart = []; save(); draw(); }; if ($("csv")) $("csv").onclick = function () { var r = [["Item", "Option", "Design", "Price (RM)"]]; cart.forEach(function (c) { r.push([c.name, c.opt || "", c.design || "", c.price || "ask"]); }); var t = r.map(function (x) { return x.map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(","); }).join("\r\n"), a = d.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + t], { type: "text/csv" })); a.download = "the-rustic-enquiry.csv"; a.click(); };
    }
    bb.onclick = function () { bp.classList.toggle("open"); };
    all(".add").forEach(function (b) { b.onclick = function () { var it = b.closest(".item,.dcard,.tier"); var s = it.querySelector(".opt"); var chosen = it.querySelector(".design-option.selected"), design = chosen ? chosen.querySelector("span").innerHTML + " (" + chosen.getAttribute("data-alt") + ")" : ""; cart.push({ name: it.getAttribute("data-name"), price: optPrice(s, it), opt: (s ? s.value : "") + (it.getAttribute("data-colour") ? ", " + it.getAttribute("data-colour") : ""), design: design }); save(); draw(); bp.classList.add("open"); }; });
    draw();
   
    var lb = d.createElement("div"); lb.id = "lb"; lb.innerHTML = "<img alt='' /><p></p><p><button type='button' id='lp'>Previous</button> <button type='button' id='ln'>Next</button> <button type='button' id='lx'>Close</button></p>"; d.body.appendChild(lb);
    var cur = 0, list = []; function lshow() { var a = list[cur]; lb.querySelector("img").src = a.href; lb.querySelector("p").innerHTML = a.querySelector("img").alt; }
    function step(k) { cur = (cur + k + list.length) % list.length; lshow(); }
    all("a.zoom").forEach(function (a) { a.onclick = function (e) { e.preventDefault(); list = all("a.zoom").filter(function (x) { return x.offsetParent !== null; }); cur = list.indexOf(a); lshow(); lb.className = "open"; }; });
    $("lp").onclick = function () { step(-1); }; $("ln").onclick = function () { step(1); }; $("lx").onclick = function () { lb.className = ""; };
    d.onkeydown = function (e) { if (lb.className !== "open") return; if (e.keyCode === 27) lb.className = ""; if (e.keyCode === 37) step(-1); if (e.keyCode === 39) step(1); };
  
    all(".q").forEach(function (q) { q.onclick = function () { q.parentNode.classList.toggle("open"); }; });
   
    (function () {
        var s = all(".slide"); if (!s.length) return; var i = 0, t; function sh() { s.forEach(function (x, k) { x.className = "slide" + (k === i ? " on" : ""); }); }
        function nx(k) { i = (i + k + s.length) % s.length; sh(); } $("snext").onclick = function () { nx(1); }; $("sprev").onclick = function () { nx(-1); }; sh(); t = setInterval(function () { nx(1); }, 5000);
    })();
  
    if ($("est")) {
        var ids = ["e1", "e2", "e3", "e4", "e5"]; function calc() { var t = +$("e1").value + $("e2").value * $("e3").value + +$("e4").value + ($("e5").checked ? 80 : 0); $("etotal").innerHTML = "RM" + t; }
        ids.forEach(function (i) { $(i).onchange = calc; $(i).oninput = calc; }); $("est").onsubmit = function (e) { e.preventDefault(); }; calc();
    }
   
    if ($("player")) all(".playlist button").forEach(function (b) { b.onclick = function () { var v = b.getAttribute("data-v"), p = $("player"); p.poster = "images/poster-" + v + ".jpg"; p.src = "videos/" + v + ".mp4"; p.play(); }; });
  
    if ($("fb")) {
        var m = $("msg"); m.oninput = function () { $("chars").innerHTML = (500 - m.value.length) + " characters left"; };
        $("fb").onsubmit = function (e) {
            e.preventDefault(); var s = $("status"), n = $("name").value.replace(/^\s+|\s+$/g, ""), em = $("email").value.replace(/^\s+|\s+$/g, ""), t = m.value.replace(/^\s+|\s+$/g, ""), kind = $("type").value;
            if (n === "" || t === "" || kind === "" || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { s.className = "err"; s.innerHTML = "Please enter your name, a valid email, enquiry type and message."; return; }
            var fields = ["Hello The Rustic, I would like to make an enquiry.", "Name: " + n, "Email: " + em, "Contact number: " + ($("phone").value || "Not provided"), "Event type: " + kind, "Event date: " + ($("eventdate").value || "Not provided"), "Venue / location: " + ($("venue").value || "Not provided"), "Estimated budget: " + $("budget").value, "Theme / colour: " + ($("theme").value || "Not provided"), "Message: " + t];
            var url = "https://wa.me/" + WANUM + "?text=" + encodeURIComponent(fields.join("\n"));
            window.rusticSubmit({ name: n, email: em, phone: $("phone").value, type: kind, eventdate: $("eventdate").value, venue: $("venue").value, budget: $("budget").value, theme: $("theme").value, collection: ($("collection") || { value: "" }).value, services: Array.prototype.map.call(document.querySelectorAll("#svcs input:checked"), function (x) { return x.value; }).join(", "), rating: ($("rating") || { value: "" }).value, website: ($("website") || { value: "" }).value, message: t }, url, s);
        };
    }
})();


(function () {
    var input = document.getElementById("leafSearch");
    if (!input) return;
    var cards = Array.prototype.slice.call(document.querySelectorAll(".product-card"));
    input.addEventListener("input", function () {
        var q = input.value.toLowerCase();
        cards.forEach(function (card) {
            card.style.display = (card.textContent || "").toLowerCase().indexOf(q) > -1 ? "" : "none";
        });
    });
})();


(function () {
    var d = document, $ = function (i) { return d.getElementById(i); }, all = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
    var rv = all(".rv"); if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .1 }); rv.forEach(function (x) { io.observe(x); }); } else { rv.forEach(function (x) { x.classList.add("in"); }); }
  
    var g = $("dgrid"); if (g && $("leafSearch")) { var cards = all(".dcard", g), orig = cards.slice(); var up = function () { var q = $("leafSearch").value.toLowerCase(), v = $("leafSort").value, n = 0; cards.forEach(function (c) { var ok = (c.textContent || "").toLowerCase().indexOf(q) > -1 && c.getAttribute("data-off") !== "1"; c.style.display = ok ? "" : "none"; if (ok) n++; }); var s = orig.slice(); if (v === "az") s.sort(function (a, b) { return a.getAttribute("data-name").localeCompare(b.getAttribute("data-name")); }); if (v === "lo") s.sort(function (a, b) { return (+a.getAttribute("data-price") || 1e9) - (+b.getAttribute("data-price") || 1e9); }); if (v === "hi") s.sort(function (a, b) { return +b.getAttribute("data-price") - +a.getAttribute("data-price"); }); s.forEach(function (c) { g.appendChild(c); }); $("leafCount").innerHTML = n + " designs"; }; $("leafSearch").oninput = up; $("leafSort").onchange = up; }
 
    var dm = d.createElement("div"); dm.id = "dm"; dm.setAttribute("role", "dialog"); dm.setAttribute("aria-modal", "true"); dm.innerHTML = '<div class="dm-box"><button type="button" class="dm-x" aria-label="Close">&times;</button><div class="dm-pics"><img class="dm-main" alt="" /><button type="button" class="dm-prev" aria-label="Previous design">&#8249;</button><button type="button" class="dm-next" aria-label="Next design">&#8250;</button><span class="dm-count"></span><div class="dm-th"></div></div><div class="dm-info"><h2></h2><p class="dm-price"></p><p class="dm-desc"></p><ul class="facts"></ul><div class="dm-more"></div><label class="dm-col"><span class="dm-ol">Colour</span> <select></select></label><div class="dm-act"><button type="button" class="dm-add">Add to enquiry</button><a class="dm-wa" target="_blank" rel="noopener">Ask on WhatsApp</a></div></div></div>'; d.body.appendChild(dm);
    var cur = null, main = dm.querySelector(".dm-main"), th = dm.querySelector(".dm-th"), sel = dm.querySelector(".dm-col select"); function mpr() { var o = sel.selectedOptions && sel.selectedOptions[0], l = o && o.getAttribute("data-label"); if (l) dm.querySelector(".dm-price").innerHTML = l; } sel.onchange = mpr;
    function openDM(c) {
        cur = c; var im = c.getAttribute("data-imgs").split("|"), n = c.getAttribute("data-name"); main.src = im[0]; main.alt = n; th.innerHTML = ""; if (im.length > 1) im.forEach(function (s, i) { var b = d.createElement("button"); b.type = "button"; b.className = i ? "" : "on"; b.innerHTML = '<img src="' + s + '" alt="Photo ' + (i + 1) + '" />'; b.onclick = function () { main.src = s; all("button", th).forEach(function (x) { x.className = ""; }); b.className = "on"; }; th.appendChild(b); });
        dm.querySelector("h2").innerHTML = n; dm.querySelector(".dm-price").innerHTML = c.getAttribute("data-label"); dm.querySelector(".dm-desc").innerHTML = c.getAttribute("data-desc");
        var f = c.getAttribute("data-facts"), ul = dm.querySelector(".facts"); ul.innerHTML = f ? f.split("|").map(function (x) { return "<li>" + x + "</li>"; }).join("") : "";
        var col = c.getAttribute("data-col") === "1", cs = c.querySelector("select.opt"); dm.querySelector(".dm-col").style.display = col ? "block" : "none"; sel.innerHTML = col && cs ? cs.innerHTML : ""; dm.querySelector(".dm-ol").innerHTML = c.getAttribute("data-optlabel") || "Colour"; mpr();
        var oldG = dm.querySelector(".dm-groups"); if (oldG) oldG.parentNode.removeChild(oldG);
        if (c.getAttribute("data-groups")) {
            (function () {
                var box = d.createElement("div"), act = dm.querySelector(".dm-act");
                var rows = Array.prototype.map.call(sel.options, function (o) { return o.value.split(", "); });
                var pick = (cs.value || sel.options[0].value).split(", ");
                function apply() { sel.value = cs.value = pick.join(", "); mpr(); }
                box.className = "dm-groups";
                c.getAttribute("data-groups").split("|").forEach(function (title, i) {
                    var cap = d.createElement("p"), seen = [];
                    cap.textContent = title; box.appendChild(cap);
                    rows.forEach(function (r) {
                        var v = r[i]; if (seen.indexOf(v) > -1) return; seen.push(v);
                        var b = d.createElement("button"); b.type = "button"; b.textContent = v;
                        b.setAttribute("data-g", i); b.setAttribute("aria-pressed", v === pick[i] ? "true" : "false");
                        b.onclick = function () {
                            pick[i] = v;
                            Array.prototype.forEach.call(box.querySelectorAll('[data-g="' + i + '"]'), function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
                            apply();
                        };
                        box.appendChild(b);
                    });
                });
                dm.querySelector(".dm-col").style.display = "none";
                act.parentNode.insertBefore(box, act); apply();
            })();
        }
        var oldSw = dm.querySelector(".dm-colours"); if (oldSw) oldSw.parentNode.removeChild(oldSw);
        if (c.getAttribute("data-colours")) {
            var sw = d.createElement("div"), cap = d.createElement("p"), act = dm.querySelector(".dm-act");
            sw.className = "dm-colours"; cap.textContent = "Colour: " + c.getAttribute("data-colour"); sw.appendChild(cap);
            c.getAttribute("data-colours").split("|").forEach(function (pair) {
                var p = pair.split(":"), b = d.createElement("button");
                b.type = "button"; b.title = p[0]; b.setAttribute("aria-label", p[0]); b.style.background = p[1];
                b.setAttribute("aria-pressed", p[0] === c.getAttribute("data-colour") ? "true" : "false");
                b.onclick = function () {
                    c.setAttribute("data-colour", p[0]); cap.textContent = "Colour: " + p[0];
                    Array.prototype.forEach.call(sw.querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
                };
                sw.appendChild(b);
            });
            act.parentNode.insertBefore(sw, act);
        }
        var pick = c.querySelector("select.opt");
        if (pick && !c.getAttribute("data-groups") && (col || !pick.hidden)) {
            (function () {
                var HEX = { "ivory white": "#f6f1e3", "blush pink": "#efb8c0", "sage green": "#9caf88", "dusty blue": "#8ca6bd", "champagne": "#e4cfa3", "white": "#ffffff", "pink": "#f2a7bd", "red": "#b3202a", "yellow": "#f2cf4a", "blue": "#3f6fb5" };
                var opts = Array.prototype.slice.call(pick.options);
                var swatch = opts.every(function (o) { return HEX[o.value.toLowerCase()]; });
                var title = c.getAttribute("data-optlabel") || (swatch ? "Colour" : "Package");
                var box = d.createElement("div"), cap = d.createElement("p"), act = dm.querySelector(".dm-act");
                box.className = swatch ? "dm-groups dm-colours" : "dm-groups"; box.appendChild(cap);
                function choose(o, b) {
                    pick.value = o.value; if (col) sel.value = o.value;
                    cap.textContent = swatch ? title + ": " + o.value : title;
                    Array.prototype.forEach.call(box.querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
                    var l = o.getAttribute("data-label"), p = +o.getAttribute("data-price");
                    if (l || p) dm.querySelector(".dm-price").innerHTML = l || "RM" + p;
                }
                opts.forEach(function (o) {
                    var b = d.createElement("button"); b.type = "button";
                    if (swatch) { b.title = o.value; b.setAttribute("aria-label", o.value); b.style.background = HEX[o.value.toLowerCase()]; } else { b.textContent = o.value; }
                    b.onclick = function () { choose(o, b); };
                    box.appendChild(b);
                    if (o.value === pick.value) choose(o, b);
                });
                dm.querySelector(".dm-col").style.display = "none";
                act.parentNode.insertBefore(box, dm.querySelector(".dm-colours") || act);
            })();
        }
        var stale = dm.querySelectorAll(".dm-groups"); if (!c.getAttribute("data-groups") && !pick && stale.length) Array.prototype.forEach.call(stale, function (x) { x.parentNode.removeChild(x); });
        dm.querySelector(".dm-add").style.display = c.getAttribute("data-wa") ? "none" : "";
        dm.querySelector(".dm-wa").href = "https://wa.me/60134817198?text=" + encodeURIComponent("Hi The Rustic, I am interested in: " + n + ". Event date: ");
        var mo = dm.querySelector(".dm-more"), vis = all(".dcard").filter(function (x) { return x.style.display !== "none"; }), ix = Math.max(0, vis.indexOf(c));
        dm.querySelector(".dm-count").innerHTML = "Design " + (ix + 1) + " of " + vis.length; var nv = vis.length > 1 ? "visible" : "hidden"; dm.querySelector(".dm-prev").style.visibility = nv; dm.querySelector(".dm-next").style.visibility = nv;
        var rel = relDesigns(); mo.innerHTML = rel.length ? "<h3>You may also like</h3><div class=\"dm-rel\"></div>" : "";
        rel.forEach(function (x) { var a = d.createElement("a"); a.href = x.u; a.innerHTML = '<img src="' + x.i + '" alt="" loading="lazy" /><span><b>' + x.n + '</b><small>' + x.l + '</small></span>'; mo.querySelector(".dm-rel").appendChild(a); });
        dm.className = "open"; dm.querySelector(".dm-x").focus();
    }
    function relDesigns() {
        var D = window.RUSTIC_DESIGNS || [], here = location.pathname.split("/").pop(), fam = function (u) { return u.split("-")[0].replace("entrance", "balloon").replace("anniversary", "balloon").replace("decor", "trays").replace("wedding", "rental"); }, seen = {}, same = [], other = []; seen[here] = 1;
        D.forEach(function (x) { if (seen[x.u]) return; seen[x.u] = 1; (fam(x.u) === fam(here) ? same : other).push(x); }); return same.concat(other).slice(0, 4);
    }
    function stepDM(k) { var v = all(".dcard").filter(function (x) { return x.style.display !== "none"; }), i = v.indexOf(cur); if (v.length > 1) openDM(v[(i + k + v.length) % v.length]); }
    dm.querySelector(".dm-prev").onclick = function () { stepDM(-1); }; dm.querySelector(".dm-next").onclick = function () { stepDM(1); };
    d.addEventListener("keydown", function (e) { if (dm.className !== "open") return; if (e.keyCode === 37) stepDM(-1); if (e.keyCode === 39) stepDM(1); });
    function closeDM() { dm.className = ""; }
    d.addEventListener("click", function (e) { var t = e.target; if (t.closest && t.closest(".padd")) return; var c = t.closest ? t.closest(".dcard") : null; if (c && (t.closest(".view-design") || t.closest(".pimg"))) { var hr = c.getAttribute("data-href"); if (hr) { location.href = hr; return; } openDM(c); } else if (t === dm || (t.closest && t.closest(".dm-x") && dm.contains(t))) { closeDM(); } });
    dm.querySelector(".dm-add").onclick = function () { var cs = cur.querySelector("select.opt"); if (cs && sel.value) cs.value = sel.value; cur.querySelector(".add").click(); closeDM(); };
 
    all(".vstage").forEach(function (st) {
        var v = st.querySelector("video"), cap = st.querySelector(".vcap"), items = all(".vitem", st);
        function pick(b, play) { items.forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); var id = b.getAttribute("data-v"); v.poster = "images/poster-" + id + ".jpg"; v.src = "videos/" + id + ".mp4"; cap.querySelector("h3").innerHTML = b.getAttribute("data-t"); cap.querySelector("p").innerHTML = b.getAttribute("data-d"); if (play) { var p = v.play(); if (p && p.catch) p.catch(function () { }); } }
        items.forEach(function (b) { b.onclick = function () { pick(b, true); }; });
    });
    
    var vm = d.createElement("div"); vm.id = "vm"; vm.innerHTML = '<div class="vm-box"><button type="button" class="dm-x" aria-label="Close">&times;</button><video controls="controls" playsinline="playsinline"></video></div>'; d.body.appendChild(vm); var vv = vm.querySelector("video");
    function closeVM() { vv.pause(); vm.className = ""; }
    all("[data-video]").forEach(function (b) { b.onclick = function () { vv.onerror = function () { vv.onerror = null; vv.src = "videos/dais-walkthrough.mp4"; vv.play(); }; vv.src = b.getAttribute("data-video"); var p = vv.play(); if (p && p.catch) p.catch(function () { }); vm.className = "open"; }; });
    vm.onclick = function (e) { if (e.target === vm || e.target.className === "dm-x") closeVM(); };
    d.addEventListener("keydown", function (e) { if (e.keyCode === 27) { closeDM(); closeVM(); } });
  
    all(".areabtn").forEach(function (b) { b.onclick = function () { all(".areabtn").forEach(function (x) { x.className = "areabtn"; }); b.className = "areabtn on"; all(".areapanel").forEach(function (p) { p.hidden = true; }); $("area-" + b.getAttribute("data-a")).hidden = false; }; });
   
    all(".fchips").forEach(function (c) { var t = d.querySelector(c.getAttribute("data-target")); all(".fchip", c).forEach(function (b) { b.onclick = function () { all(".fchip", c).forEach(function (x) { x.className = "fchip"; }); b.className = "fchip on"; var f = b.getAttribute("data-f"); all(".pf", t).forEach(function (p) { p.style.display = (f === "all" || p.getAttribute("data-cat") === f) ? "" : "none"; }); }; }); });
  
    if ($("spotImg")) { var dots = function (c) { $("spotC").innerHTML = c.split(",").map(function (x) { return '<span style="background:' + x + '"></span>'; }).join(""); }; var sws = all(".sw"); sws.forEach(function (b) { b.onclick = function () { sws.forEach(function (x) { x.className = "sw"; }); b.className = "sw on"; $("spotImg").src = b.getAttribute("data-img"); $("spotT").innerHTML = b.getAttribute("data-t"); $("spotD").innerHTML = b.getAttribute("data-d"); dots(b.getAttribute("data-c")); }; }); dots(sws[0].getAttribute("data-c")); }
})();


(function () {
    var d = document, $ = function (i) { return d.getElementById(i); }, all = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }, CFG = window.RUSTIC_CFG || {}, reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { } return null; }
  
    var C = 2 * Math.PI * 21, btt = d.createElement("button"); btt.id = "btt"; btt.type = "button"; btt.setAttribute("aria-label", "Back to top");
    btt.innerHTML = '<svg viewBox="0 0 50 50" aria-hidden="true"><circle class="bg" cx="25" cy="25" r="21"/><circle class="fg" cx="25" cy="25" r="21" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '"/></svg><span class="arr">&#8593;</span>'; d.body.appendChild(btt);
    var fg = btt.querySelector(".fg");
    function onScroll() {
        var h = d.documentElement, max = h.scrollHeight - h.clientHeight, p = max > 0 ? h.scrollTop / max : 0; fg.style.strokeDashoffset = C * (1 - p); btt.classList.toggle("show", h.scrollTop > 350);
        all(".hero-about,.hero-port").forEach(function (e) { if (!reduce) e.style.backgroundPosition = "50% " + Math.min(60, h.scrollTop * .18) + "px"; });
    }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    btt.onclick = function () {
        var y0 = window.pageYOffset, t0 = null, dur = Math.min(1400, 350 + y0 * .22), h = d.documentElement; btt.classList.add("fly"); h.style.scrollBehavior = "auto";
        function st(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; window.scrollTo(0, y0 * (1 - e)); if (k < 1) requestAnimationFrame(st); else { h.style.scrollBehavior = ""; btt.classList.remove("fly"); } }
        if (reduce) { window.scrollTo(0, 0); btt.classList.remove("fly"); h.style.scrollBehavior = ""; } else requestAnimationFrame(st);
    };
    
    var toast = d.createElement("div"); toast.id = "toast"; toast.setAttribute("role", "status"); d.body.appendChild(toast); var tt;
    function say(m) { toast.innerHTML = m; toast.className = "on"; clearTimeout(tt); tt = setTimeout(function () { toast.className = ""; }, 2200); }
    d.addEventListener("click", function (e) { var a = e.target.closest ? e.target.closest(".add") : null; if (a && !a.closest("#basket")) say("&#10003; Added to your cart"); });
    
    var dk = d.createElement("button"); dk.id = "dkBtn"; dk.type = "button"; dk.setAttribute("aria-label", "Toggle dark mode"); d.body.appendChild(dk);
    function setDark(on) { d.documentElement.classList.toggle("dark", on); dk.innerHTML = on ? "&#9788;" : "&#9790;"; }
    setDark(ls("rusticDark") === "1"); dk.onclick = function () { var on = !d.documentElement.classList.contains("dark"); setDark(on); ls("rusticDark", on ? "1" : "0"); };
   
    var PAGES = [["About us", "about.html"], ["Services", "services.html"], ["Gallery", "gallery.html"], ["Portfolio", "portfolio.html"], ["Watch videos", "portfolio.html#videos"], ["How to book", "how-to-book.html"], ["FAQ", "faq.html"], ["Testimonials", "testimonials.html"], ["Contact and map", "contact.html"], ["Packages and price list", "dais-package-2027.html"], ["Budget planner", "planner.html"]];
    var sq = d.createElement("div"); sq.id = "sq"; sq.setAttribute("role", "dialog"); sq.setAttribute("aria-modal", "true"); sq.innerHTML = '<div class="sq-box"><input id="sqIn" type="text" placeholder="Search designs, packages, pages..." autocomplete="off" aria-label="Search the site" /><ul id="sqOut"></ul><p class="note">Tip: press / to search, Esc to close.</p></div>'; d.body.appendChild(sq);
    var menu = $("menu"); if (menu) { var li = d.createElement("li"); li.className = "navsearch"; li.innerHTML = '<button type="button" id="sBtn" aria-label="Search the site"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> <span>Search</span></button>'; menu.appendChild(li); $("sBtn").onclick = openS; }
    function openS() { sq.className = "open"; $("sqIn").value = ""; render(""); setTimeout(function () { $("sqIn").focus(); }, 30); }
    function closeS() { sq.className = ""; }
    function render(q) {
        q = q.toLowerCase().replace(/^\s+|\s+$/g, ""); var out = [], D = window.RUSTIC_DESIGNS || [];
        if (!q) { PAGES.slice(0, 6).forEach(function (p) { out.push('<li><a href="' + p[1] + '"><span class="pg">&#8250;</span><span><b>' + p[0] + '</b><small>Page</small></span></a></li>'); }); }
        else {
            PAGES.forEach(function (p) { if (p[0].toLowerCase().indexOf(q) > -1) out.push('<li><a href="' + p[1] + '"><span class="pg">&#8250;</span><span><b>' + p[0] + '</b><small>Page</small></span></a></li>'); });
            D.forEach(function (x) { if (out.length < 14 && (x.n + " " + x.l).toLowerCase().indexOf(q) > -1) out.push('<li><a href="' + x.u + '"><img src="' + x.i + '" alt="" /><span><b>' + x.n + '</b><small>' + x.l + '</small></span></a></li>'); });
        }
        $("sqOut").innerHTML = out.length ? out.join("") : "<li class='none'>No results. Try dais, gift trays, backdrop or package.</li>";
    }
    $("sqIn").oninput = function () { render(this.value); };
    $("sqIn").onkeydown = function (e) { if (e.keyCode === 13) { var a = $("sqOut").querySelector("a"); if (a) location.href = a.getAttribute("href"); } };
    sq.onclick = function (e) { if (e.target === sq) closeS(); };
    d.addEventListener("keydown", function (e) { var t = (e.target.tagName || "").toLowerCase(); if (e.key === "/" && t !== "input" && t !== "textarea" && t !== "select") { e.preventDefault(); openS(); } if (e.keyCode === 27) closeS(); });
    
    if (!reduce && window.matchMedia && matchMedia("(hover:hover)").matches) all(".dcard,.ccard").forEach(function (c) { c.addEventListener("mousemove", function (e) { var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = "perspective(700px) rotateY(" + x * 7 + "deg) rotateX(" + (-y * 7) + "deg) translateY(-4px)"; }); c.addEventListener("mouseleave", function () { c.style.transform = ""; }); });

    all(".dgrid .dcard,.cgrid .ccard").forEach(function (c, i) { c.style.animation = "rise .6s ease both"; c.style.animationDelay = Math.min(i, 11) * 60 + "ms"; });
   
    var ty = $("typer"); if (ty) { var W = ["your dais", "your gift trays", "your photobooth corner", "your balloons", "your whole celebration"], wi = 0, ci = 0, del = false; (function tick() { var w = W[wi]; ty.innerHTML = w.slice(0, ci); if (reduce) { ty.innerHTML = W[0]; return; } if (!del && ci < w.length) { ci++; setTimeout(tick, 70); } else if (!del) { del = true; setTimeout(tick, 1300); } else if (ci > 0) { ci--; setTimeout(tick, 35); } else { del = false; wi = (wi + 1) % W.length; setTimeout(tick, 250); } })(); }
   
    var cdI = $("cdDate"); if (cdI) {
        var o = $("cdOut"); function cd() {
            var v = cdI.value; if (!v) { o.innerHTML = "<strong>--</strong><span>days to go</span>"; return; } var n = Math.ceil((new Date(v + "T00:00:00") - new Date().setHours(0, 0, 0, 0)) / 864e5); ls("rusticEvent", v);
            if (n < 0) o.innerHTML = "<strong>&#9825;</strong><span>Congratulations on your celebration!</span>"; else if (n === 0) o.innerHTML = "<strong>Today!</strong><span>Selamat pengantin baru</span>"; else o.innerHTML = "<strong>" + n + "</strong><span>days to go" + (n < 90 ? " &middot; time to confirm your decor" : "") + "</span>";
        }
        cdI.min = new Date().toISOString().slice(0, 10); var sv = ls("rusticEvent"); if (sv) cdI.value = sv; cdI.onchange = cd; cd();
    }
   
    var page = location.pathname.split("/").pop() || "index.html";
    d.addEventListener("click", function (e) { var c = e.target.closest ? e.target.closest(".dcard") : null; if (c && (e.target.closest(".view-design") || e.target.closest(".pimg")) && !e.target.closest(".padd") && !c.getAttribute("data-href")) { var l = []; try { l = JSON.parse(ls("rusticRecent") || "[]"); } catch (x) { } var it = { n: c.getAttribute("data-name"), i: c.getAttribute("data-imgs").split("|")[0], u: page }; l = l.filter(function (z) { return z.n !== it.n; }); l.unshift(it); ls("rusticRecent", JSON.stringify(l.slice(0, 6))); } });
    if ($("recentRow")) { var rl = []; try { rl = JSON.parse(ls("rusticRecent") || "[]"); } catch (x) { } if (rl.length) { $("recent").hidden = false; $("recentRow").innerHTML = rl.map(function (z) { return '<a href="' + z.u + '"><img src="' + z.i + '" alt="" /><span>' + z.n + '</span></a>'; }).join(""); } }
   
    var lb = $("lb"); if (lb) { var sx = 0; lb.addEventListener("touchstart", function (e) { sx = e.changedTouches[0].clientX; }, { passive: true }); lb.addEventListener("touchend", function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) $(dx < 0 ? "ln" : "lp").click(); }); }
    
    all("#stars button").forEach(function (b) { b.onclick = function () { var v = +b.getAttribute("data-v"); $("rating").value = v; all("#stars button").forEach(function (x) { x.className = (+x.getAttribute("data-v") <= v) ? "on" : ""; }); }; });
    var fb = $("fb"); if (fb) {
        var F = ["name", "email", "phone", "type", "eventdate", "venue", "budget", "theme", "msg"]; try { var dr = JSON.parse(ls("rusticDraft") || "{}"); F.forEach(function (k) { if (dr[k] && $(k)) $(k).value = dr[k]; }); if ($("msg") && $("chars")) $("chars").innerHTML = (500 - $("msg").value.length) + " characters left"; } catch (e) { }
        fb.addEventListener("input", function () { var o = {}; F.forEach(function (k) { if ($(k)) o[k] = $(k).value; }); ls("rusticDraft", JSON.stringify(o)); });
        if ($("eventdate")) $("eventdate").min = new Date().toISOString().slice(0, 10);
        if (CFG.formEmbed && $("embedForm")) $("embedForm").innerHTML = '<h2>Or use our Google Form</h2><div class="mapbox tall"><iframe title="Enquiry form" src="' + CFG.formEmbed + '" loading="lazy">Loading...</iframe></div>';
    }
    window.rusticSubmit = function (p, wa, s) {
        if (p.website) { return; } delete p.website; p.submitted = new Date().toLocaleString("en-MY"); p.page = location.href; var openWA = !$("alsoWA") || $("alsoWA").checked;
        function done(ok) { s.className = ok ? "" : "err"; s.innerHTML = ok ? "Thank you! Your enquiry has been sent to The Rustic team." + (openWA ? " WhatsApp is opening so you can send it too." : "") : "We could not save your enquiry online. Please use WhatsApp so your message reaches us."; if (ok) { ls("rusticDraft", "{}"); fb.reset(); if ($("chars")) $("chars").innerHTML = "500 characters left"; all("#stars button").forEach(function (x) { x.className = ""; }); say("&#10003; Enquiry sent"); } if (openWA || !ok) window.open(wa, "_blank"); }
        if (!CFG.endpoint) { console.warn("RUSTIC_CFG.endpoint is empty: enquiry not saved to Google Sheets. See SETUP_FORM_TO_EXCEL.txt"); done(true); return; }
        s.className = ""; s.innerHTML = "Sending...";
        fetch(CFG.endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(p) }).then(function (r) { return r.json(); }).then(function (r) { if (!r.ok) throw 0; done(true); }).catch(function () { done(false); });
    };
})();


(function () {
    var d = document, $ = function (i) { return d.getElementById(i); }, all = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }, CFG = window.RUSTIC_CFG || {};
    function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { } return null; }
    function money(n) { return "RM" + Math.round(n).toLocaleString("en-MY"); }
    all(".ptabs button").forEach(function (b) { b.onclick = function () { all(".ptabs button").forEach(function (x) { x.className = ""; }); b.className = "on"; all(".tiers").forEach(function (t) { t.hidden = true; }); $(b.getAttribute("data-p")).hidden = false; }; });
    function seg(id) { all(".seg button").forEach(function (b) { b.className = b.getAttribute("data-t") === id ? "on" : ""; });["pfPhotos", "pfFilms"].forEach(function (x) { if ($(x)) $(x).hidden = (x !== id); }); }
    all(".seg button").forEach(function (b) { b.onclick = function () { seg(b.getAttribute("data-t")); }; });
    if ($("pfFilms")) { if (location.hash === "#videos") seg("pfFilms"); window.addEventListener("hashchange", function () { if (location.hash === "#videos") seg("pfFilms"); }); }
   
    var pl = $("plPkg"); if (pl) {
        var lastLines = [], lastTot = "";
        function calc() {
            var lines = [], sub = 0, tmin = 0, tmax = 0, dep = 0, po = pl.options[pl.selectedIndex], pp = +po.value;
            if (pp > 0) { lines.push([po.getAttribute("data-n"), pp]); sub += pp; tmin = +po.getAttribute("data-tmin"); tmax = +po.getAttribute("data-tmax"); dep = +po.getAttribute("data-dep"); }
            $("plTr").disabled = pp > 0;
            all("#plAdd input").forEach(function (i) { var q = Math.max(0, +i.value || 0); if (q > 0) { var v = q * (+i.getAttribute("data-p")); lines.push([i.getAttribute("data-n") + (q > 1 ? " x " + q : ""), v]); sub += v; } });
            if (!pp) { var to = $("plTr").options[$("plTr").selectedIndex]; tmin = +to.getAttribute("data-min"); tmax = +to.getAttribute("data-max"); }
            var lo = sub + tmin, hi = sub + tmax, bud = +$("plBudget").value || 0;
            $("plRange").innerHTML = sub || tmax ? (lo === hi ? money(lo) : money(lo) + " &ndash; " + money(hi)) : "RM0";
            $("plLines").innerHTML = lines.length ? lines.map(function (l) { return "<li><span>" + l[0] + "</span><b>" + money(l[1]) + "</b></li>"; }).join("") + (tmax ? "<li><span>Transport (estimate)</span><b>" + (tmin === tmax ? money(tmin) : money(tmin) + " - " + money(tmax)) + "</b></li>" : "") : "<li class='none'>Choose a package or add items to start.</li>";
            var bar = $("plBar"), st = $("plStatus"); if (bud > 0) { var pc = Math.min(100, hi / bud * 100); bar.style.width = pc + "%"; bar.className = lo > bud ? "over" : (hi > bud ? "mid" : ""); st.innerHTML = lo > bud ? "About " + money(lo - bud) + " over your budget at the lowest estimate." : (hi > bud ? "Within budget at the lowest estimate; the high estimate goes over." : "Within your budget."); } else { bar.style.width = "0"; st.innerHTML = "Enter your budget to compare."; }
            $("plDep").innerHTML = dep ? "Booking deposit for this package: from " + money(dep) + "." : "The booking deposit is confirmed with the team.";
            lastLines = lines.slice(); lastTot = $("plRange").textContent;
            var msg = "Hi The Rustic, here is my estimate from the budget planner:%0A" + lines.map(function (l) { return encodeURIComponent("- " + l[0] + ": " + money(l[1])) + "%0A"; }).join("") + encodeURIComponent("Estimated total (with transport): " + lastTot + ". Event date: ");
            $("plWA").href = "https://wa.me/" + (CFG.whatsapp || "60134817198") + "?text=" + msg;
        }
        all("#plPkg,#plTr,#plBudget,#plAdd input").forEach(function (e) { e.addEventListener("input", calc); e.addEventListener("change", calc); }); calc();
        $("plCSV").onclick = function () { var r = [["Item", "Amount (RM)"]].concat(lastLines); r.push(["Estimated total with transport", lastTot]); var t = r.map(function (x) { return x.map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(","); }).join("\r\n"), a = d.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + t], { type: "text/csv" })); a.download = "the-rustic-budget.csv"; a.click(); };
        $("plPrint").onclick = function () { window.print(); };
        var cl = all("#plCheck input"), saved = []; try { saved = JSON.parse(ls("rusticCheck") || "[]"); } catch (e) { }
        function prog() { var n = cl.filter(function (x) { return x.checked; }).length; $("clBar").style.width = (n / cl.length * 100) + "%"; $("clTxt").innerHTML = n + " of " + cl.length + " done"; ls("rusticCheck", JSON.stringify(cl.map(function (x, i) { return x.checked ? i : -1; }).filter(function (x) { return x > -1; }))); }
        cl.forEach(function (x, i) { x.checked = saved.indexOf(i) > -1; x.onchange = prog; }); prog();
    }
})();


(function () {
    var d = document, chips = [].slice.call(d.querySelectorAll(".chips button")); if (!chips.length) return;
    chips.forEach(function (b) {
        b.onclick = function () {
            chips.forEach(function (x) { x.className = ""; }); b.className = "on"; var f = b.getAttribute("data-chip");
            [].slice.call(d.querySelectorAll(".dcard")).forEach(function (c) { c.setAttribute("data-off", (f === "all" || c.getAttribute("data-cat") === f) ? "0" : "1"); });
            var q = d.getElementById("leafSearch"); if (q) { if (document.createEvent) { var e = d.createEvent("Event"); e.initEvent("input", true, true); q.dispatchEvent(e); } else { q.oninput && q.oninput(); } }
        };
    });
})();


(function () { Array.prototype.forEach.call(document.querySelectorAll(".dcard"), function (c) { var s = c.querySelector("select.opt"); if (s && s.options.length > 1 && (c.getAttribute("data-col") === "1" || !s.hidden)) c.classList.add("noadd"); }); })();
