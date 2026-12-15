// Lightbox: klik op een foto in de galerij (detailpagina's, mobiele dialog en "Sfeer" op de home)
// opent de foto groot in een dialog, met vorige/volgende, pijltjestoetsen en swipe.
(function () {
    var SEL = ".subpage-gallery img, .foto-dialog-lijst img, .photo-collage img";
    var GROUP = ".subpage-gallery, .foto-dialog-lijst, .photo-collage";
    var dialog, beeld, onderschrift, teller, vorige, volgende;
    var items = [];
    var index = 0;

    // alleen op grotere schermen (tablet en desktop); op mobiel blijft het bij de gewone foto's
    var groot = window.matchMedia("(min-width: 38em)");

    // foto's bereikbaar met toetsenbord en hulpsoftware
    function maakBedienbaar() {
        document.querySelectorAll(SEL).forEach(function (img) {
            if (groot.matches) {
                img.tabIndex = 0;
                img.setAttribute("role", "button");
            } else {
                img.removeAttribute("tabindex");
                img.removeAttribute("role");
            }
        });
    }
    maakBedienbaar();
    groot.addEventListener("change", maakBedienbaar);

    function bouw() {
        dialog = document.createElement("dialog");
        dialog.className = "lightbox";
        dialog.setAttribute("aria-label", "Foto vergroot");
        dialog.innerHTML =
            '<button type="button" class="lightbox-sluit" aria-label="Sluiten">Sluiten</button>' +
            '<button type="button" class="lightbox-vorige" aria-label="Vorige foto"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
            '<figure><img alt="" /><figcaption></figcaption></figure>' +
            '<button type="button" class="lightbox-volgende" aria-label="Volgende foto"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
            '<p class="lightbox-teller" aria-live="polite"></p>';
        document.body.appendChild(dialog);

        beeld = dialog.querySelector("img");
        onderschrift = dialog.querySelector("figcaption");
        teller = dialog.querySelector(".lightbox-teller");
        vorige = dialog.querySelector(".lightbox-vorige");
        volgende = dialog.querySelector(".lightbox-volgende");

        dialog.querySelector(".lightbox-sluit").addEventListener("click", function () { dialog.close(); });
        vorige.addEventListener("click", function () { toon(index - 1); });
        volgende.addEventListener("click", function () { toon(index + 1); });

        // klik naast de foto sluit
        dialog.addEventListener("click", function (e) {
            if (e.target === dialog) dialog.close();
        });

        dialog.addEventListener("keydown", function (e) {
            if (e.key === "ArrowLeft") toon(index - 1);
            if (e.key === "ArrowRight") toon(index + 1);
        });

        // swipe op touch
        var startX = null;
        dialog.addEventListener("pointerdown", function (e) { startX = e.clientX; });
        dialog.addEventListener("pointerup", function (e) {
            if (startX === null) return;
            var dx = e.clientX - startX;
            startX = null;
            if (Math.abs(dx) > 50) toon(index + (dx < 0 ? 1 : -1));
        });
    }

    function laadVoor(i) {
        var img = items[(i + items.length) % items.length];
        if (img) new Image().src = img.currentSrc || img.src;
    }

    function toon(i) {
        index = (i + items.length) % items.length;
        var bron = items[index];
        beeld.src = bron.currentSrc || bron.src;
        beeld.alt = bron.alt;
        onderschrift.textContent = bron.alt;
        teller.textContent = (index + 1) + " / " + items.length;
        laadVoor(index + 1);
        laadVoor(index - 1);
    }

    function open(img) {
        if (!dialog) bouw();
        var groep = img.closest(GROUP);
        items = Array.prototype.slice.call(groep.querySelectorAll("img"));
        var meerdere = items.length > 1;
        vorige.hidden = volgende.hidden = teller.hidden = !meerdere;
        toon(items.indexOf(img));
        dialog.showModal();
    }

    document.addEventListener("click", function (e) {
        var img = e.target.closest && e.target.closest(SEL);
        if (img && groot.matches) open(img);
    });

    document.addEventListener("keydown", function (e) {
        if (groot.matches && (e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches(SEL)) {
            e.preventDefault();
            open(e.target);
        }
    });
})();
