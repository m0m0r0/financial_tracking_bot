async function connectToGoogleSheets(){
    try{
        const client = await auth.getClient();
        const sheets = google.sheets({version: 'v4', auth: client});
        console.log('Deu boa a conexao com a api do google sheets');
        return sheets;
    } catch(error){
        console.error('Deu erro para conectar com o google sheets:', error.message);
    }
}

