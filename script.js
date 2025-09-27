//problema que vai ajudar a entender o ForEach, Map, Reduce e Filter
//O forEach vai ser utilizado para passar todos os LI para a tela, você cria o modelo como quer que apareça, e dentro dele o forEach vai preencher com os dados do array de objetos


//passo01 - selecionar a lista onde os itens vão ser inseridos'

let list = document.querySelector('ul');

function valueFormat(value) {
    const valorFormatado = value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    })
    return valorFormatado
}

//passo02 - criar a função de click no botão que vai mostrar os itens na tela
//obs: realizar o foreach primeiro para depois atrelar na função de click
//estrutura criada para o forEach, que vai preencher o modelo com os dados do array

function showMenu() { //função de click para aparecer o foreach na tela
    //sempre precisa de uma variavel que comece do zero para receber os itens do array
    //se a variavel ficar fora da função, sempre vai acrescentando os itens, se quiser que comece do zero toda vez que clicar, precisa estar dentro da função
    let myList = ''
    menuOptions.forEach(element => {
        //o "mylist +=" é para ir acrescentando os itens, se colocar só o "=", ele vai sobrescrever e mostrar só o último
        myList += `
            <li>  
                <img src="${element.src}" alt="${element.name}">
                <p>${element.name}</p>
                <p class="value">${valueFormat(element.price)}</p>
            </li>
        `
    });
    //passo03 acrescentar o conteúdo na tela, alterando o innerHTML da lista
    list.innerHTML = myList;
}


//passo04 - Usar o MAP para criar um novo array com os preços acrescidos de 10%

function showDiscountedPrices() { //função de clicar para aparecer o map na tela
    let myList = ''
    const newPrice = menuOptions.map(item => {
        return {
            ...item, //"...item" é para copiar todas as propriedades do objeto original "Spread operator"
            price: item.price - (item.price * 0.1), //aqui você altera só a propriedade que quer mudar
        };
    });

    //repetindo o forEach para preencher o modelo com os dados do array "newPrice", que é o novo array criado com o map
    newPrice.forEach(element => {

        myList += `<li>  
            <img src="${element.src}" alt="${element.name}">
            <p>${element.name}</p>
            <p class="value">${valueFormat(element.price)}</p>
        </li>`;
    });

    list.innerHTML = myList;
}



//passo05 - Usar o REDUCE para somar o valor total do cardápio
function showTotalPrice() {
    const valueTotal = menuOptions.reduce((acc, item) => {
        return acc + item.price;
    }, 0);
    list.innerHTML = `<li>O valor total do cardápio é : ${valueFormat(valueTotal)}</li>`;
}



//passo06 - Usar o FILTER para mostrar só os itens veganos

function showVeganOptions() {
    let myList = ''
    const veganOptions = menuOptions.filter(itemVegan => {
        return itemVegan.vegan === true;
    })

    veganOptions.forEach(element => {

        myList += `<li>  
            <img src="${element.src}" alt="${element.name}">
            <p>${element.name}</p>
            <p class="value">${valueFormat(element.price)}</p>
        </li>`;
    });

    list.innerHTML = myList;
}


