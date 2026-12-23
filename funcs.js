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



async function update_spreadsheet(spreadsheetId, range, valueInputOption, _values){
    const client = await auth.getClient();
    const sheets = google.sheets({version: 'v4', auth: client});

    const resource = {
        _values
    };
    try{
        const result = await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: 'sheet1',
        valueInputOption: 'RAW',
        resource,       
        });
        console.log(`${result.data.updates.updatedCells} células adicionadas.`);
        return result;
    }catch(error){
        if(error.response && error.response.data && error.response.data.error){
            console.error('Erro na API do Google:', error.response.data.error.message);
        } else {
            console.error('Erro no sistema:', error.message);
        }
    }
}
