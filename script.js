// Script simples para alternar abas (sem necessidade de framework)
// Define uma função chamada showTab que recebe o nome da aba como parâmetro
function showTab(tabName) {
    // Esconde todas as abas
    // Obtém todos os elementos com a classe 'tab-content' (as seções de conteúdo das abas)
    var tabs = document.getElementsByClassName('tab-content');
    // Loop para percorrer todos os elementos obtidos
    for (var i = 0; i < tabs.length; i++) {
        // Remove a classe 'active' de cada elemento, ocultando-o (baseado no CSS que define display: none para .tab-content sem active)
        tabs[i].classList.remove('active');
    }
    // Remove active dos botões
    // Obtém todos os elementos com o nome 'tab-button' (nota: isso parece um erro; provavelmente deveria ser getElementsByClassName, pois 'tab-button' é uma classe, não um name)
    var buttons = document.getElementsByName('tab-button');
    // Loop para percorrer todos os botões obtidos
    for (var i = 0; i < buttons.length; i++) {
        // Remove a classe 'active' de cada botão, desmarcando-o como ativo
        buttons[i].classList.remove('active');
    }
    // Mostra a aba selecionada
    // Adiciona a classe 'active' ao elemento com o ID correspondente ao tabName, tornando-o visível (baseado no CSS que define display: block para .tab-content.active)
    document.getElementById(tabName).classList.add('active');
    // Adiciona a classe 'active' ao elemento que disparou o evento (o botão clicado), destacando-o como ativo
    event.target.classList.add('active');
}