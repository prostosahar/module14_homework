window.addEventListener('load', () => {
    const savedImages = localStorage.getItem('savedImages');
    if (savedImages) {
        const url = JSON.parse(savedImages);
        renderImages(url);
    }
});

function Calcul()
{
    const page = document.getElementById('page');
    const limit = document.getElementById('limit');
    const valueInputPage = page.value;
    const valueInputLimit = limit.value;
    const numberInputPage = Number(valueInputPage);
    const numberInputLimit = Number(valueInputLimit);
    const returnText = document.getElementById('returnText');
    const imageContainer = document.getElementById('imageContainer');
    
    returnText.innerHTML = "";
    imageContainer.innerHTML = "";
    
    if (!isNaN(numberInputPage) && !isNaN(numberInputLimit))
    {
        console.log(numberInputPage);
        console.log(numberInputLimit);
        if ((numberInputPage < 1 || numberInputPage > 10) && (numberInputLimit < 1 || numberInputLimit > 10))
        {
            returnText.innerHTML = "Номер страницы и лимит вне диапазона от 1 до 10";
        }
        else if (numberInputPage < 1 || numberInputPage > 10)
        {
            returnText.innerHTML = "Номер страницы вне диапазона от 1 до 10";
        }
        else if (numberInputLimit < 1 || numberInputLimit > 10)
        {
            returnText.innerHTML = "Лимит вне диапазона от 1 до 10";
        }
        else
        {
            const url = `https://jsonplaceholder.typicode.com/photos?_page=${numberInputPage}&_limit=${numberInputLimit}`;
            console.log(url);
            
            fetch(url)
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Ошибка');
                    }
                    return response.json();
                })
                .then((images) =>{
                    const imageUrl = images.map(photo => photo.url);
                    localStorage.setItem('savedImages', JSON.stringify(imageUrl));
                    renderImages(imageUrl);
                })
                .catch(() => {console.log("Ошибка");});
        }
    }
    else
    {
        returnText.innerHTML = "Вы не ввели число";
    }  
}

function renderImages(url) {
    const container = document.getElementById('imageContainer');
    container.innerHTML = '';
    url.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        container.appendChild(img);
    });
}