


/*
    Verifica se o navegador suporta o local storage
*/
function isStorageAvailable(){

    try{
        return typeof localStorage !== 'undefined';

    }catch(error){
        return false;

    }
}


/* 
    Recuperar dados do local storage
*/
export function getData(key){

    if(!isStorageAvailable())
        return null;


    try{
        // Recuperar o valor armazenado no navegador
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;

    }catch(error){
        // Log do erro em caso de falha
        console.error("Error ao recuperar item do local storage", error);
        return null;
    }

}



/*
    Armazena dados do local storage
*/
export function storageData(key, item){

    if(!isStorageAvailable())
        return null;


    try{
        // Converter o objeto para JSON e salvar no navegador
        localStorage.setItem(key, JSON.stringify(item));

    }catch(error){
        console.log("Error ao gravar o item no local storage");

    }

}