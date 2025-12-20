
// call element from dom
let NameUser = document.getElementById('NameUser')
let PhoneUser = document.getElementById('PhoneUser')
let EmailUser = document.getElementById('EmailUser')
let AddressUser = document.getElementById('address')
let groupUser = document.getElementById('group')
let checkValue = document.querySelectorAll('input[type="checkbox"]')

let lightBoxContainer = document.getElementById('lightBoxContainer')
let lightBox = document.getElementById('lightBox')

// select item to add card in html 
let productlist = document.querySelector('.productlist')
// search
let searchInput = document.querySelector('#searchInput')

// btn
let SaveBtn = document.querySelector('.save-Contact')
let cancelBtn = document.querySelector('.cancel')
let addItemBtn = document.getElementById('addItem')
// close by x mark
let closeBtn = document.getElementById('close')
// updatabtn
let updateBtn =document.querySelector('.updateBtn')

// show form to add data
addItemBtn.addEventListener("click",function(){
    lightBoxContainer.classList.remove('d-none')
})
// close by x mark
closeBtn.addEventListener("click",function(){
    lightBoxContainer.classList.add('d-none')
})

// getdata
let arrayData =JSON.parse(localStorage.getItem('list')) || [];

// get data in localStorage
if (localStorage.getItem('list')){
    arrayData = JSON.parse(localStorage.getItem('list'))
    display();
}

function getdata(e){
    e.preventDefault();
    // checked value 
    let checkbox = [];
    checkValue.forEach(element => {
    if (element.checked) {
        checkbox.push(element.value) ;
    }
    });

    if(Validation(NameUser) && Validation(PhoneUser) && Validation(EmailUser)){
        // check number if it duplicated
        let isDuplicate = arrayData.some(item => item.phone === PhoneUser.value);
    if(isDuplicate){
        lightBoxContainer.classList.add('d-none');
        Swal.fire({
        title: 'Duplicate Phone Number',
        text: 'A contact with this phone number already exists!',
        icon: 'error',
        confirmButtonText: 'OK'
        }).then(() => {
        lightBoxContainer.classList.remove('d-none');
        });
        return; 
    }


    let dataObj ={
        pID: Date.now(),
        Name:NameUser.value.trim(),
        phone:PhoneUser.value,
        Email:EmailUser.value,
        Address:AddressUser.value,
        group:groupUser.value,
        check:checkbox ,
    }

    arrayData.push(dataObj);

    // set data in local storage 
    localStorage.setItem('list',JSON.stringify(arrayData))
    // display data
    display();
    TotalArr();
    emergencyCount();
    FavoriteCount()
    filterfavArr = arrayData.filter(item => item.check.includes("Favorite"));
    filteremergencyArr=arrayData.filter(item => item.check.includes("Emergency"));
    filteremergencyfun()
    filterfun()
    clearfun();

    // close form
    lightBoxContainer.classList.add('d-none');
    // sweetalert  to add
    Swal.fire({
    title: "Added!",
    text: "Contact has been added Successfully",
    icon: "success",
    showConfirmButton: false ,
    timer:1500
});
    }
}

// clear form 
function clearfun(){
    // clear values from inputs
    NameUser.value = "";
    PhoneUser.value = "";
    EmailUser.value = "";
    AddressUser.value = "";
    groupUser.value = "";
    checkValue.forEach(ch => ch.checked = false);
}

// display data

function display(list = arrayData){
    let box='';
    for(let i=0 ;i<list.length;i++){
        let checkHTML = '';
        let star=''
        let heart=''
        if(list[i].check.includes("Emergency") && list[i].check.includes("Favorite")) {
            checkHTML = `<p class="fiter-calls d-flex"><i class="fa-solid fa-heart-pulse"></i>Emergency</p>`;
            heart=`<i class="fa-solid fa-heart-pulse"></i>`
            star=`<i class="fa-solid fa-star"></i>`
        }else if(list[i].check.includes("Favorite")){
            star=`<i class="fa-solid fa-star"></i>`
        }else if(list[i].check.includes("Emergency")){
            checkHTML = `<p class="fiter-calls d-flex"><i class="fa-solid fa-heart-pulse"></i>Emergency</p>`;
            heart=`<i class="fa-solid fa-heart-pulse"></i>`
        }
        let groupClass = '';
        switch(list[i].group.trim().toLowerCase()){
            case 'other':
                groupClass = 'other';
                break;
            case 'work':
                groupClass = 'work';
                break;
            case 'family':
                groupClass = 'family';
                break;
            case 'school':
                groupClass = 'school';
                break;
            case 'friends':
                groupClass = 'friends';
                break;
            default:
                groupClass = 'd-none';
        }

        let charName = list[i].Name.split(' ').map(word=>word[0]).join("").toUpperCase();

        box += `
        <div class="col ">
    <div class="card infoUser">
    <div class="card-body">
        <div id="information-user">
            <div class="info-user">
                <div class="user-name">
                    <p>${charName}</p>
                    ${star}
                    ${heart}
                </div>
                <div class="textUser">
                    <h5>${list[i].Name.replace(searchInput.value,`<span class="searchValue">${searchInput.value}</span>`)}</h5>
                    <p class="d-flex gap-2 align-items-center"><i class="fa-solid fa-phone"></i> <span class="num">${list[i].phone}</span></p>
                </div>
            </div>
            <div class="email-user">
                <p class="d-flex gap-2"><i class="fa-solid fa-envelope"></i>${list[i].Email}</p>
            </div>
            <div class="location">
                <p class="d-flex gap-2"><i class="fa-solid fa-location-dot"></i>${list[i].Address}</p>
            </div>
            <div class="group-user d-flex  gap-2">
                <p class="user-type ${groupClass}">${list[i].group}</p>
                ${checkHTML}
            </div>
        </div>
    </div>
    <div class="d-flex justify-content-between iconsCall">
        <div class="d-flex gap-2">
            <abbr title="Call"><i class="fa-solid fa-phone"></i></abbr>
            <abbr title="Email"><i class="fa-solid fa-envelope"></i></abbr>
        </div>
        <div class="d-flex gap-2">
            <abbr title="Favorite"><i class="fa-regular fa-star"></i></abbr>
            <abbr title="Emergency"><i class="fa-regular fa-heart"></i></abbr>
            <abbr title="Edit"><i class="fa-solid fa-pen" onclick="editfun(${list[i].pID})"></i></abbr>
            <abbr title="Delete"><i class="fa-solid fa-trash" onclick="deletefun(${list[i].pID})"></i></abbr>
        </div>
    </div>
    </div>
</div> 
        `
    }
    productlist.innerHTML =box;
}

// Delete function
function deletefun(id){
    let index = arrayData.findIndex(function(item){
        return item.pID == id
    })

    // save value of deleted item 
    let deletedName = arrayData[index].Name;

    // frist i delete item or not ?
    Swal.fire({
        title: "Delete Contact?",
        text: `Are you sure you want to delete ${deletedName}? This action cannot be undone.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {

        if (result.isConfirmed) {

            // delete it 
            arrayData.splice(index, 1);
            localStorage.setItem('list', JSON.stringify(arrayData));
            display();
            TotalArr();
            emergencyCount();
            FavoriteCount()
            filterfavArr = arrayData.filter(item => item.check.includes("Favorite"));
            filteremergencyArr=arrayData.filter(item => item.check.includes("Emergency"));
            filteremergencyfun()
            filterfun()

            Swal.fire({
                title: "Deleted!",
                text: "Contact has been deleted.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
}


// edit function
let globalIndex;
function editfun(id){
    // edit item by id
    let index = arrayData.findIndex(function(item){
        return item.pID == id
    })

    globalIndex =index
    // show form frist
    lightBoxContainer.classList.remove('d-none')
    // updata data to form
    NameUser.value = arrayData[index].Name
    PhoneUser.value = arrayData[index].phone
    EmailUser.value = arrayData[index].Email
    AddressUser.value = arrayData[index].Address
    groupUser.value = arrayData[index].group
    
    checkValue.forEach(ch => {
        ch.checked = arrayData[index].check.includes(ch.value);
    });

    // disapper addbtn and show updatabtn
    SaveBtn.classList.add('d-none')
    updateBtn.classList.remove('d-none')
}

// handle updateBtn
function updatefun(e){
    e.preventDefault();
    let checkbox = [];
    checkValue.forEach(element => {
        if (element.checked) {
            checkbox.push(element.value);
        }
    });
    // updata data from form to card
    arrayData[globalIndex].Name = NameUser.value 
    arrayData[globalIndex].phone = PhoneUser.value 
    arrayData[globalIndex].Email = EmailUser.value
    arrayData[globalIndex].Address = AddressUser.value 
    arrayData[globalIndex].group = groupUser.value 
    arrayData[globalIndex].check = checkbox
    // edit item from local storage
    localStorage.setItem('list',JSON.stringify(arrayData));
    display();
    clearfun()
    TotalArr();
    emergencyCount();
    filterfavArr = arrayData.filter(item => item.check.includes("Favorite"));
    FavoriteCount();
    filteremergencyArr=arrayData.filter(item => item.check.includes("Emergency"));
    filteremergencyfun()
    filterfun()
    // close form
    lightBoxContainer.classList.add('d-none');
    // change button
    SaveBtn.classList.remove('d-none')
    updateBtn.classList.add('d-none')
    // sweetalert
    Swal.fire({
    title: "Updata!",
    text: "Contact has been updated Successfully",
    icon: "success",
    showConfirmButton: false ,
    timer:1500
});
}

// search
function searchFun(){
    let searchedArr=[];
    let term = searchInput.value.trim().toLowerCase()
    for(let i =0 ;i<arrayData.length ; i++){
        if(arrayData[i].Name.toLowerCase().includes(term)){
            searchedArr.push(arrayData[i])
        }
    }
    display(searchedArr)
}


// total function 
let totalArr =document.querySelector('.total');
function TotalArr(){
    totalArr.innerHTML = arrayData.length;
}
TotalArr();

// Emergency counter 
let CountEmergency =document.querySelector('.CountEmergency')

function emergencyCount() {
    CountEmergency.innerHTML = arrayData.filter(item => item.check.includes("Emergency")).length;
}
emergencyCount();


// Favorite counter 
let CountFavourite =document.querySelector('.CountFavourite')

function FavoriteCount() {
    CountFavourite.innerHTML = arrayData.filter(item => item.check.includes("Favorite")).length;
}
FavoriteCount();


// display contact 

let filterFavourite= document.querySelector('.calls')
let filteremergency= document.querySelector('.emergCalss')

let filterfavArr=arrayData.filter(item => item.check.includes("Favorite"));
let filteremergencyArr=arrayData.filter(item => item.check.includes("Emergency"));

function filterfun(){
    let box = '';

    if(filterfavArr.length == 0){
        box = `<p class="text-center mt-4">No favorites yet</p>`;
    } else {
        for(let i = 0; i < filterfavArr.length; i++){

            let star = '';
            let heart = '';
            let checkHTML = '';

            if(filterfavArr[i].check.includes("Favorite") && filterfavArr[i].check.includes("Emergency")) {
                star = `<i class="fa-solid fa-star"></i>`;
                heart = `<i class="fa-solid fa-heart-pulse"></i>`;
                checkHTML = `<p class="fiter-calls d-flex"><i class="fa-solid fa-heart-pulse"></i>Emergency</p>`;
            } else if(filterfavArr[i].check.includes("Favorite")) {
                star = `<i class="fa-solid fa-star"></i>`;
            } else if(filterfavArr[i].check.includes("Emergency")) {
                heart = `<i class="fa-solid fa-heart-pulse"></i>`;
                checkHTML = `<p class="fiter-calls d-flex"><i class="fa-solid fa-heart-pulse"></i>Emergency</p>`;
            }
            let firstName = filterfavArr[i].Name
                .split(' ')
                .map(word => word[0])
                .join('')
                .toUpperCase();

            box += `
                <div class="contain-fav">
                    <div class="calls">
                        <div class="contain-calling">
                            <div class="contain-name">
                                <div class="name">${firstName}</div>
                                <div class="txt-name">
                                    <h5>${filterfavArr[i].Name}</h5>
                                    <p>${filterfavArr[i].phone}</p>
                                </div>
                            </div>
                            <div><i class="fa-solid fa-phone"></i></div>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    filterFavourite.innerHTML = box;
}
filterfun()

// Emergency
function filteremergencyfun(){
    let box = '';

    if(filteremergencyArr.length == 0){
        box = `<p class="text-center mt-4">No favorites yet</p>`;
    } else {
        for(let i = 0; i < filteremergencyArr.length; i++){

            let star = '';
            let heart = '';
            let checkHTML = '';

            if(filteremergencyArr[i].check.includes("Favorite") && filteremergencyArr[i].check.includes("Emergency")) {
                star = `<i class="fa-solid fa-star"></i>`;
                heart = `<i class="fa-solid fa-heart-pulse"></i>`;
                checkHTML = `<p class="fiter-calls d-flex"><i class="fa-solid fa-heart-pulse"></i>Emergency</p>`;
            } else if(filteremergencyArr[i].check.includes("Favorite")) {
                star = `<i class="fa-solid fa-star"></i>`;
            } else if(filteremergencyArr[i].check.includes("Emergency")) {
                heart = `<i class="fa-solid fa-heart-pulse"></i>`;
                checkHTML = `<p class="fiter-calls d-flex"><i class="fa-solid fa-heart-pulse"></i>Emergency</p>`;
            }
            let firstName = filteremergencyArr[i].Name
                .split(' ')
                .map(word => word[0])
                .join('')
                .toUpperCase();

            box += `
                <div class="contain-fav">
                    <div class="calls">
                        <div class="contain-calling">
                            <div class="contain-name">
                                <div class="name">${firstName}</div>
                                <div class="txt-name">
                                    <h5>${filteremergencyArr[i].Name}</h5>
                                    <p>${filteremergencyArr[i].phone}</p>
                                </div>
                            </div>
                            <div><i class="fa-solid fa-phone"></i></div>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    filteremergency.innerHTML = box;
}
filteremergencyfun()













SaveBtn.addEventListener("click",getdata)
updateBtn.addEventListener("click",updatefun)
searchInput.addEventListener("input",searchFun)


// validation 

let itemRegex= {
    NameUser: /^[A-Za-z\s]{2,50}$/,
    PhoneUser:/^(01)[0125][0-9]{8}$/,
    EmailUser:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/,
}

function Validation(input){
    // check empty or invalid
    if(input.value.length ==0 || !itemRegex[input.id].test(input.value)){
        input.nextElementSibling.classList.replace('d-none','d-block')
        return false;
    }else if(itemRegex[input.id].test(input.value)){
        input.nextElementSibling.classList.replace('d-block','d-none')
        return true;
    }
}

// calling
let validationInputs = [NameUser,PhoneUser,EmailUser]
validationInputs.forEach(item=>{
    item.addEventListener("input",function(){
        Validation(this)
    });
    item.addEventListener("blur",function(){
        item.nextElementSibling.classList.replace('d-block','d-none');
    })
})