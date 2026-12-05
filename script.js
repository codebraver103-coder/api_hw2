let user={
    name:"Alex",
    age:25,
    city:"London"
}
const{name,age,city}=user;
document.querySelector('#name').innerHTML="Name:"+user.name;
document.querySelector('#age').innerHTML="Age:"+user.age;
document.querySelector('#city').innerHTML="City"+user.city;