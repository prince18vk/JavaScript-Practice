const button=document.getElementById('stop-btn');


function showTime(){
    const currentTime=new Date();   //new date is automatically available in javascript
    //console.log(currentTime);  //it is the very basic way of showing the time. So we have to write something else.
    const time=`${currentTime.getHours()}:${currentTime.getMinutes()}:${currentTime.getSeconds()}`;
    document.getElementById('time').innerText=time;
}
//showTime();


//Yhann pe hme baar baar page refresh karna pdega current time display karne kk liye isiliye ham 2 tarah kk functions use krenge jisse time updated rhega
// 1) setTimeout -- ye function kuch fixed second pe apne aap ko call krega.But ye sirf ekbaar hi krega
// 2) setInterval -- ye har kuch set time pe call hota rhega.jisse hamara time updated rhega.

let interval=setInterval(showTime,1000);   //here 1000 is a milliseconds.matlab itne time pe ye function call hota rhega

button.addEventListener('click',()=>{
    clearInterval(interval);   //clearInterval is a built in function . isme ham interval variable ko pass kar diye h.
})