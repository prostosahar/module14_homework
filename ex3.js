function Calcul()
{
    const input = document.getElementById('input');
    const valueInput = input.value;
    const numberInput = Number(valueInput);
    const returnText = document.getElementById('returnText');
    const imageContainer = document.getElementById('imageContainer');
    
    returnText.innerHTML = "";
    imageContainer.innerHTML = "";
    
    if (!isNaN(numberInput))
    {
        console.log(valueInput);
        if (numberInput < 1 || numberInput > 10)
        {
            returnText.innerHTML = "Число вне диапазона от 1 до 10";
        }
        else
        {
            const xhr = new XMLHttpRequest();
            const url = `https://jsonplaceholder.typicode.com/photos?_limit=${numberInput}`;
            console.log(url);
            
            xhr.onload = function() {
                if (xhr.status === 200)
                {
                    const data = JSON.parse(xhr.responseText);
                    
                    data.forEach(image => {
                        const img = document.createElement('img');
                        img.src = image.url;
                        imageContainer.appendChild(img);
                    });
                    
                    returnText.innerHTML = `Загружено ${data.length} фото`;
                }
                else {
                    returnText.innerHTML = `Ошибка: ${xhr.status}`;
                }
            };
            
            xhr.onerror = function (){
                returnText.innerHTML = `Ошибка запроса: ${xhr.status}`;
            };
            
            xhr.open("GET", url);
            xhr.send();
        }
    }
    else
    {
        returnText.innerHTML = "Вы не ввели число";
    }
}