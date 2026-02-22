let api="https://fakestoreapi.com/products"
const cards=document.querySelector(".cards")
const buyitems=document.querySelector("#buyitems")
const modalspace=document.querySelector(".modalspace")
const deleteditem=document.querySelector("#deleteditem")
const itemscards=document.querySelector(".itemscards")
const newnumber=document.querySelector(".newnumber")

const getdata= async (link)=>{
let req =  await fetch(link);
let data = await req.json();
alldata=data
writedata(data)}
getdata(api)
let info=[
    // {
    //     id:3,
    //     title:"Men clauthes",
    //     price:22,
    //     description:"lorem20 klmlksanccccccccccccccojkwbdskamd saojcniCZ., ",
    //     category:"mens' clothing",
    //     image:"https://www.gettyimages.com/photos/designer-clothing",
    //     rating:{
    //         rate:4.1,
    //         count:251,
    //     }
    // }
]
newnumber.textContent=info.length

const korzinka=()=>{ 
      itemscards.innerHTML=""   
   info.forEach(item=>{
    itemscards.innerHTML+=`
    <div class="itemsrow">
                    <img class="mainimg2" src="${item.image}" alt="">
                     <div class="moneywith">
                        <h3 class="nomilari">${item.title.slice(0,20)}</h3>
                       <div class="narxi">
                         <span>Count: ${item.rating.count}</span> <h4>Price:${item.price}$</h4>
                       </div>
                     </div>
                     <i onclick="deleteditemlar(${item.id})" id="deleteditem" class="fa-solid fa-trash-can"></i>
                </div>`
   })
} 

let alldata=[]
const writedata  = (maindata) => {
cards.innerHTML+=""
maindata.forEach((item)=>{
    cards.innerHTML+=`<div class="box">
                        <img class="mainimg" src="${item.image}" alt="">
                        <h3 class="category">Category:${item.category.slice(0,20)}...</h3>
                        <p class="title">Title:${item.title.slice(0,30)}...</p>
                        <p class="description">Description:${item?.description.slice(0,20)}...</p>
                         <div class="hoveritemsforbox">
                            <button onclick="addtocards(${item.id})" class="inlinebuton">Add to cart</button> 
                            <div class="hoverinline">
                                <div class="firsticons">
                                    <i class="fa-solid fa-share-nodes"></i> Share
                                </div>
                                <div class="secondicons">
                                    <i class="fa-solid fa-arrow-right-arrow-left"></i>
                                    Compare
                                </div>
                                <div class="thirdicon">
                                    <i class="fa-regular fa-heart"></i>
                                    Like
                                </div>
                            </div>
                         </div>
                        <div class="rating">
                            <span class="reatingplace"> Rating: ${item.rating.rate}</span>
                            <span class="count"> Count: ${item.rating.count}</span>
                        </div>
                        <span class="narxi">
                           Narxi:${item.price}
                        </span>
                    </div>
    `
})
}
buyitems.addEventListener("click",()=>{
modalspace.classList.toggle("active")
})
deleteditem.addEventListener("click",()=>{
        modalspace.classList.remove("active")
})


const addtocards=(id)=>{
console.log(id,alldata);
const filterdata=alldata.find((item)=>{
    return item.id===id
})
console.log(filterdata);

const obj={
        id:info.length+1,
        title:filterdata.title,
        price:filterdata.price,
        description:filterdata.description,
        category:filterdata.category,
        image:filterdata.image,
        rating:{
            rate:filterdata.rating.rate,
            count:filterdata.rating.count,
               }
}
console.log(obj);
info.push(obj)
korzinka(obj)
newnumber.textContent=info.length
}
const deleteditemlar = (id) => {
    info= info.filter(item => item.id !== id); 
    korzinka()
    newnumber.textContent=info.length
}
deleteditem.addEventListener("click",()=>{
    deleteditemlar()
    writedata(data)
})
