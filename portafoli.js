// Filtre de projectes
    const botons = document.querySelectorAll(".filtres button");
    const targetes = document.querySelectorAll(".targeta");
    const comptador = document.getElementById("comptador");

    function filtrar(categoria) {
      let total = 0;

      targetes.forEach(function (targeta) {
        if (categoria === "tots" || targeta.dataset.cat === categoria) {
          targeta.hidden = false;
          total++;
        } else {
          targeta.hidden = true;
        }
      });

      botons.forEach(function (boto) {
        boto.setAttribute("aria-pressed", boto.dataset.filtre === categoria);
      });

      comptador.textContent = total + " projecte(s) mostrat(s)";
    }

    botons.forEach(function (boto) {
      boto.addEventListener("click", function () {
        filtrar(boto.dataset.filtre);
      });
    });

    filtrar("tots");

    // Obre el currículum en una pestanya nova
    const botoCV = document.getElementById("cv");