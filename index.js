let url ="https://v2.jokeapi.dev/joke/Any";
async function getInfo(){
    try{
        const config = {
            headers:{Accept:"Application/json"}
        }
        let fact = await axios.get(url,config);
        console.log(fact.data);
        return fact.data;
    }catch(err){
        return "API not found currently . Try again later"
    }

}
let btn = document.querySelector(".btn");
btn.addEventListener("click",async()=>{
    result = document.querySelector(".result");
   
    let res = await getInfo();
    if (res.error) {
        result.innerText = res.error;
    } else if (res.type === "single") {
        result.innerText = res.joke;
    } else if (res.type === "twopart") {
        result.innerText = `Ques: ${res.setup}\n\nAns: ${res.delivery}`;
    } else {
        result.innerText = "Unexpected joke format.";
    }
})