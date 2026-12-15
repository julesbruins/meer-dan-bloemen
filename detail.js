// Detailpagina's: op mobiel staan de eerste 3 foto's in de pagina (de rest is met CSS verborgen).
// De knop "meer foto's laden" opent een dialog met de overige foto's. Die worden pas dan geladen.
(function () {
    var galerij = document.querySelector(".subpage-gallery");
    var knop = document.querySelector(".meer-foto-knop");
    var dialog = document.querySelector(".foto-dialog");
    if (!galerij || !knop || !dialog) return;

    var extra = Array.prototype.slice.call(galerij.querySelectorAll("img")).slice(3);
    if (extra.length === 0) {
        knop.remove();
        dialog.remove();
        return;
    }

    var lijst = dialog.querySelector(".foto-dialog-lijst");
    var gevuld = false;

    knop.addEventListener("click", function () {
        if (!gevuld) {
            extra.forEach(function (img) {
                var kopie = img.cloneNode(true);
                kopie.loading = "lazy";
                lijst.appendChild(kopie);
            });
            gevuld = true;
        }
        dialog.showModal();
    });

    dialog.querySelector(".sluit-foto-dialog").addEventListener("click", function () {
        dialog.close();
    });

    // klik naast de foto's (op de achtergrond van de dialog) sluit de dialog ook
    dialog.addEventListener("click", function (e) {
        if (e.target === dialog) dialog.close();
    });
})();
