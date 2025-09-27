//VERSÃO REDUZIDA PARA APRENDIZADO
//1 - problema que vai ajudar a entender o ForEach, Map, Reduce e Filter
//2 - O forEach vai ser utilizado para passar todos os LI para a tela, você cria o modelo como quer que apareça, e dentro dele o forEach vai preencher com os dados do array de objetos


//3 - selecionar a lista onde os itens vão ser inseridos'
const buttonMenu = document.querySelector('.button-menu');
const buttonMap = document.querySelector('.button-map');
const buttonTotal = document.querySelector('.button-total');
const buttonVegan = document.querySelector('.button-vegan');
let list = document.querySelector('ul');


//11 - criando a função para formatar o valor como moeda brasileira
function valueFormat(value) {
    const valorFormatado = value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    })
    return valorFormatado
}

//4 - realizar o foreach primeiro para depois atrelar na função de click
//5 - criar a função de click no botão que vai mostrar os itens na tela

//6 - A partir do momento que eu coloquei o array como parâmetro na função, A FUNÇÃO PERDE O PODER, e so vai funcionar se eu passar um array como argumento
//7 - Então quando eu chamo o "showMenu(newPrice)" na função do map, eu estou passando o array "newPrice" como argumento, e a função vai funcionar com esse array
//8 - Mas quando eu aperto no botão do "showMenu", eu não estou passando nenhum array como argumento, então a função não vai funcionar

function showMenu(array) { //função de click para aparecer o foreach na tela
    //sempre precisa de uma variavel que comece do zero para receber os itens do array
    //se a variavel ficar fora da função, sempre vai acrescentando os itens, se quiser que comece do zero toda vez que clicar, precisa estar dentro da função
    let myList = ''
    array.forEach(element => {
        //o "mylist +=" é para ir acrescentando os itens, se colocar só o "=", ele vai sobrescrever e mostrar só o último
        myList += `
            <li>  
                <img src="${element.src}" alt="${element.name}">
                <p>${element.name}</p>
                <p class="value">${valueFormat(element.price)}</p> 
            </li>
        `
    });
    // acrescentar o conteúdo na tela, alterando o innerHTML da lista
    list.innerHTML = myList;
}


//Usando o MAP para criar um novo array com os preços acrescidos de 10%

function showDiscountedPrices() { //função de clicar para aparecer o map na tela
    let myList = ''
    const newPrice = menuOptions.map(item => {
        return {
            ...item, //"...item" é para copiar todas as propriedades do objeto original "Spread operator"
            price: item.price - (item.price * 0.1), //aqui você altera só a propriedade que quer mudar
        };
    });

    //repetindo o forEach para preencher o modelo com os dados do array "newPrice", que é o novo array criado com o map
    showMenu(newPrice);

}


function showTotalPrice() {
    const valueTotal = menuOptions.reduce((acc, item) => {
        return acc + item.price;
    }, 0)
    list.innerHTML = `<li>O valor total do cardápio é : ${valueFormat(valueTotal)}</li>`;
}

function showVeganOptions() {
    let myList = ''
    const veganOptions = menuOptions.filter(item => item.vegan);
    showMenu(veganOptions);
}



//9 - Para que a partir do momento que eu apertar o botao do "showMenu", ele vai receber o array "menuOptions" so que nesse caso, o addEventListener ja começa a executar a função, entao ele ja aparece o menu assim que carrega a pagina
//10 - Para resolver isso, eu preciso criar uma função anonima, que so vai executar a função "showMenu(menuOptions)" quando eu clicar no botão
buttonMenu.addEventListener('click', () => showMenu(menuOptions))
buttonMap.addEventListener('click', showDiscountedPrices)
buttonTotal.addEventListener('click', showTotalPrice)
buttonVegan.addEventListener('click', showVeganOptions)