const maindiv=document.getElementById('main');
const books =[
  { 
    "id": "001",
    "author": "Chinua Achebe",
    "country": "Nigeria",
    "imageLink": "https://m.media-amazon.com/images/I/51i3Od1VGpL._SY445_SX342_.jpg",
    "language": "English",
    "link": "https://en.wikipedia.org/wiki/Things_Fall_Apart\n",
    "pages": 209,
    "title": "Things Fall Apart",
    "year": 1958
  },
  {
    "id": "002",
    "author": "Hans Christian Andersen",
    "country": "Denmark",
    "imageLink": "https://m.media-amazon.com/images/I/71ITkgzdB0L._SY522_.jpg",
    "language": "Danish",
    "link": "https://en.wikipedia.org/wiki/Fairy_Tales_Told_for_Children._First_Collection.\n",
    "pages": 784,
    "title": "Fairy tales",
    "year": 1836
  },
  {
    "id": "003",
    "author": "Dante Alighieri",
    "country": "Italy",
    "imageLink": "https://m.media-amazon.com/images/I/51i-9SGWr-L.jpg",
    "language": "Italian",
    "link": "https://en.wikipedia.org/wiki/Divine_Comedy\n",
    "pages": 928,
    "title": "The Divine Comedy",
    "year": 1315
  },
  {
    "id": "004",
    "author": "Albert T. Clay, Jr. Jastrow, Morris",
    "country": "Sumer and Akkadian Empire",
    "imageLink": "https://m.media-amazon.com/images/I/817AVeqISxL._SY522_.jpg",
    "language": "Akkadian",
    "link": "https://en.wikipedia.org/wiki/Epic_of_Gilgamesh\n",
    "pages": 160,
    "title": "The Epic Of Gilgamesh",
    "year": -1700
  },
  {
    "id": "005",
    "author": " Ricardo Graham",
    "country": "Achaemenid Empire",
    "imageLink": "https://m.media-amazon.com/images/I/81ZgYA2JW1L._SY522_.jpg",
    "language": "Hebrew",
    "link": "https://en.wikipedia.org/wiki/Book_of_Job\n",
    "pages": 176,
    "title": "The Book Of Job",
    "year": -600
  },
  {
    "id": "006",
    "author": "Hanan Al-Shaykh",
    "country": "India/Iran/Iraq",
    "imageLink": "https://m.media-amazon.com/images/I/81ANAMxZ3hL._SY522_.jpg",
    "language": "Arabic",
    "link": "https://en.wikipedia.org/wiki/One_Thousand_and_One_Nights\n",
    "pages": 288,
    "title": "One Thousand and One Nights",
    "year": 1200
  },
  {
    "id": "007",
    "author": "Lee Milton Hollander ",
    "country": "Iceland",
    "imageLink": "https://m.media-amazon.com/images/I/51x-H0ucWAL._SY445_SX342_.jpg",
    "language": "Old Norse",
    "link": "https://en.wikipedia.org/wiki/Nj%C3%A1ls_saga\n",
    "pages": 384,
    "title": "Njal's Saga",
    "year": 1350
  },
  {
    "id": "008",
    "author": "Jane Austen",
    "country": "United Kingdom",
    "imageLink": "https://m.media-amazon.com/images/I/71QlyxnQrDL._UF1000,1000_QL80_.jpg",
    "language": "English",
    "link": "https://en.wikipedia.org/wiki/Pride_and_Prejudice\n",
    "pages": 226,
    "title": "Pride and Prejudice",
    "year": 1813
  },
  {
    "id": "009",
    "author": "Honore de Balzac",
    "country": "France",
    "imageLink": "https://m.media-amazon.com/images/I/41EQwMEdI-L._SY445_SX342_.jpg",
    "language": "French",
    "link": "https://en.wikipedia.org/wiki/Le_P%C3%A8re_Goriot\n",
    "pages": 443,
    "title": "Le P`ere Goriot",
    "year": 1835
  },
  {
    "id": "010",
    "author": "Samuel Beckett",
    "country": "Republic of Ireland",
    "imageLink": "https://www.rob-tomlinson.com/files/a-good-read/samuell-beckett-molloy-malone-dies-the-unnamable.jpg",
    "language": "French, English",
    "link": "https://en.wikipedia.org/wiki/Molloy_(novel)\n",
    "pages": 256,
    "title": "Molloy, Malone Dies, The Unnamable, the trilogy",
    "year": 1952
  }
  ]
function displayBooks()
{
 books.forEach(function(ele,ind)
 {
    const div=document.createElement('div');
    div.classList.add('bookdiv');

    const div1=document.createElement('div');
    div1.classList.add('bookimg');

    const div2=document.createElement('div');
    div2.classList.add('bookdata');

    const div3=document.createElement('div');
    div3.classList.add('butt')
    
    const div4=document.createElement('div');
    div4.classList.add('buttbox')

    const image=document.createElement('img');
    image.src=ele.imageLink;

    const text1=document.createElement('h5');
    text1.textContent=ele.title;
     const text=document.createElement('p');
    text.textContent="Author: "+ele.author;

     const text2=document.createElement('p');
    text2.textContent="Pages: "+ele.pages;
     const text3=document.createElement('p');
    text3.textContent="Year:"+ele.year;
     const text4=document.createElement('p');
    text4.textContent="Language: "+ele.language;
    const text5=document.createElement('p');
    text5.textContent="Country: "+ele.country;
    const button=document.createElement('button');
    button.textContent="+";
     const button1=document.createElement('button');
    button1.textContent="-";
     const button2=document.createElement('button');
    button2.textContent="Reset";
       const text6=document.createElement('p');
       let quantity=0;
        text6.textContent=quantity;
        text6.style.fontSize="30px";
        text6.style.fontWeight="bolder";
         const text7=document.createElement('p');
        text7.textContent="Quantity ";
        const imgcart=document.createElement('img');
        imgcart.src="https://i.pinimg.com/736x/f2/12/4e/f2124e83e9fd8ddeb31ac7cdb59f544c.jpg";
        imgcart.classList.add('cart');
           
     div4.append(button1,text6,button)
      div3.append(text7,div4,button2);
      div2.append(text1,text,text2,text3,text4,text5,div3,imgcart);
      div1.append(image);
      div.append(div1,div2);
      maindiv.appendChild(div);

button.addEventListener('click',()=>
{
  quantity++;
  text6.textContent=quantity;
  text6.style.color="darkgreen";
})

button1.addEventListener('click',()=>
{
  if(quantity>0)
  {
    quantity--;
    text6.textContent=quantity;
    text6.style.color="darkgreen";
  }
  else{
    text6.style.color="black";
  }
})

button2.addEventListener('click',()=>
{
  quantity=0;
  text6.textContent=quantity;
  text6.style.color="black";
})
 })

}
 displayBooks()

const timerBox = document.createElement('div');
const popup=document.getElementById('timer');
const reminder=document.createElement('p');
const crossbut=document.createElement('div');
timerBox.appendChild(crossbut);
timerBox.appendChild(reminder);
popup.appendChild(timerBox)
crossbut.addEventListener('click',fun);
function fun()
{
  popup.style.display="none";
  clearTimeout(cross);
}

const salesEndDate=new Date('2025-07-07T00:00:00')
let cross=setTimeout(() => {
  const timer = setInterval(()=>
{
  const now =new Date();
  const show=salesEndDate-now;
  if(show<=0)
  {
    clearInterval(timer);
    reminder.textContent="The sales event ended!";
    return;

  }

  const days=Math.floor(show/(1000*60*60*24));
  const hours=Math.floor((show/(1000*60*60))%24);
  const minutes=Math.floor((show/(1000*60))%60);
  const seconds=Math.floor((show/(1000))%60);
  reminder.classList.add('tim');
  timerBox.classList.add('timer-box');
  crossbut.textContent = "✖"; 
crossbut.classList.add('butcross');
  reminder.textContent=`Hurry Up The Discount Sales is going to be end by -----     ${days}d ${hours}hr ${minutes}m ${seconds}s`;
  reminder.style.color="red";
  reminder.style.fontWeight="bold";
  reminder.style.fontSize="20px";
},1000);
  
},1000);













