<script>
function abrirTela(tela) {
    document.getElementById("menu").style.display = "none";

    let telas = ["jogo", "atualizacoes"];
    telas.forEach(t => {
        if(document.getElementById(t)) {
            document.getElementById(t).style.display = "none";
        }
    });

    document.getElementById(tela).style.display = "block";
}
</script>