function Calcul()
{
    const input1 = document.getElementById('input1');
    const input2 = document.getElementById('input2');
    const valueInput1 = input1.value;
    const valueInput2 = input2.value;
    const numberInput1 = Number(valueInput1);
    const numberInput2 = Number(valueInput2);
    const returnText = document.getElementById('returnText');
    const imageContainer = document.getElementById('imageContainer');
    
    returnText.innerHTML = "";
    imageContainer.innerHTML = "";
    
    if (!isNaN(numberInput1) && !isNaN(numberInput2))
    {
        console.log(valueInput1);
        console.log(valueInput2);
        if ((numberInput1 < 100 || numberInput1 > 300) || (numberInput2 < 100 || numberInput2 > 300))
        {
            returnText.innerHTML = "Одно из чисел вне диапазона от 100 до 300";
        }
        else
        {
            const url = `https://dummyimage.com/${numberInput1}x${numberInput2}/`;
            console.log(url);
            
            fetch(url)
                .then((response) =>{
                    const img = document.createElement('img');
                    img.src = url;
                    img.style = `width:${valueInput1}px; height:${valueInput2}px;`;
                    imageContainer.appendChild(img);
                })
                .catch(() => {console.log("Ошибка");});
        }
    }
    else
    {
        returnText.innerHTML = "Вы не ввели число";
    }
}