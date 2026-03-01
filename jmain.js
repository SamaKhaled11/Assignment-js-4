let formLogin = document.getElementById('form');
let nav = document.getElementById('nav');
let Welcome = document.getElementById('Welcome');
let signup = document.getElementById('signup');
let signin = document.getElementById('signin');
let uName= document.getElementById('uName');
let addU = document.getElementById('addU');
let submit = document.getElementById('submit');
let uEmail = document.getElementById('uEmail');
let uPassword = document.getElementById('uPassword');
let reqI = document.getElementById('reqI');
let exist = document.getElementById('exist');
let userWelcome = document.getElementById('userWelcome');
if(localStorage.getItem('user') != null){
    arr = JSON.parse(localStorage.getItem('user'));
    displayInfo(arr);
}
else{
    var arr = [];
}

function userLogin(){
    let users = JSON.parse(localStorage.getItem('user'));
    for(var i=0;i<users.length;i++){
        if(users[i].email === uEmail.value && users[i].password === uPassword.value){
            formLogin.classList.add('d-none');
            nav.classList.remove('d-none');
            Welcome.classList.remove('d-none');
            userWelcome.textContent=`Welcome ${users[i].name}`;
            break;
        }
    }
}

function getForm(){
    formLogin.classList.remove('d-none');
    nav.classList.add('d-none');
    Welcome.classList.add('d-none');
}

function uSingUp(){
    signup.classList.add('d-none');
    submit.classList.add('d-none');
    signin.classList.remove('d-none');
    uName.classList.remove('d-none');
    addU.classList.remove('d-none')
}

function uSingIn(){
    signup.classList.remove('d-none');
    submit.classList.remove('d-none');
    signin.classList.add('d-none');
    uName.classList.add('d-none');
    addU.classList.add('d-none')
    success.classList.add('d-none');
    reqI.classList.add('d-none');
}

function addUser(){
    let f=true;
    if(localStorage.getItem('user') != null){
        let users = JSON.parse(localStorage.getItem('user'));
        for(var i=0;i<users.length;i++){
        if(users[i].email === uEmail.value){
          f=false;
          break;
        }
    }
    }
    if(f){
        if(uName.value != "" && uEmail.value != "" && uPassword.value != ""){
        let userInfo = {
        name: uName.value,
        email:uEmail.value,
        password: uPassword.value
        };
        arr.push(userInfo);
        reqI.classList.add('d-none');
        localStorage.setItem('user',JSON.stringify(arr));
        var success = document.getElementById('success');
        success.classList.remove('d-none');
        exist.classList.add('d-none');
        }
        else{
           reqI.classList.remove('d-none');
        }
    }
    else{
        exist.classList.remove('d-none');
    }
}

function displayInfo(arr){
    uEmail.value=arr[0].email;
    uPassword.value=arr[0].password;
}