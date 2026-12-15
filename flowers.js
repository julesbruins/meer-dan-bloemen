// Achtergrondbloemen: afwisselend links en rechts langs de rand, verdeeld over de volledige paginalengte.
// Het aantal volgt de hoogte van de pagina, met vaste afstand per kant, zodat bloemen nooit over elkaar heen vallen.
(function () {
    var wrap = document.querySelector(".background-flowers");
    if (!wrap) return;
    var sjabloon = wrap.querySelector(".flower");
    if (!sjabloon) return;
    var desktop = window.matchMedia("(min-width: 60em)");

    // vaste reeksen, zodat het patroon gevarieerd is maar bij elke keer laden hetzelfde blijft
    var draai = [120, -40, 30, -110, 60, 200, -60, 150];
    var rand = [5, 15, 11, 9, 14, 7, 12, 10]; // hoeveel vw de bloem buiten beeld valt
    var spiegel = [true, false, false, true, false, true, false, false];

    function bouw() {
        wrap.querySelectorAll(".flower").forEach(function (f) {
            if (f !== sjabloon) f.remove();
        });
        sjabloon.hidden = true;
        if (!desktop.matches) return;

        var pagina = wrap.clientHeight;
        var h = window.innerHeight * 0.4; // gelijk aan height: 40vh in de CSS
        var stap = h * 2.2; // afstand tussen twee bloemen aan dezelfde kant
        var teller = 0;

        [["links", -h * 0.2], ["rechts", stap / 2]].forEach(function (kant) {
            for (var y = kant[1]; y <= pagina - h; y += stap) {
                var f = sjabloon.cloneNode();
                f.hidden = false;
                var k = teller++ % draai.length;
                f.style.top = Math.round(y) + "px";
                f.style[kant[0] === "links" ? "left" : "right"] = "-" + rand[k] + "vw";
                f.style.rotate = draai[k] + "deg";
                if (spiegel[k]) f.style.scale = "-1 1";
                wrap.appendChild(f);
            }
        });
    }

    // opnieuw indelen als de pagina van hoogte of breedte verandert
    var timer;
    function plan() {
        clearTimeout(timer);
        timer = setTimeout(function () {
            bouw();
        }, 150);
    }

    bouw();
    if ("ResizeObserver" in window) new ResizeObserver(plan).observe(document.body);
    window.addEventListener("resize", plan);
})();
