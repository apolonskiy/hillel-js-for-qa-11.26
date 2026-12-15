

// fetch('https://swapi.dev/apis/1')
//     .then(response => {console.log('RESP', response); return response.text()})
//     .then(data => console.log('RESP PROCESSED', data))
//     .catch(error => console.error('ERROR', error));


    const asyncFetchSwPerson = async (id) => {
        try {
            const response = await fetch(`https://swapi.dev/api/people/${id}`);
            console.log('RESP', response);
            const data = await response.json();
            console.log('RESP PROCESSED', data);
            return data;
        } catch (error) {
            console.error('ERROR', error);
        }
    };
    console.log(await asyncFetchSwPerson(3));