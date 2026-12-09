const  javascript=async()=>{
    try{
        const res = await  fetch("www.google.com");
        if(res.data.success){
            console.log(res.data)
        }else{
            console.log("something went wrong")
        }
    }catch(error){
        console.log(error?.data?.message)
    }
}
javascript();

const obj = {
    name:"Ayush",
    address:{
        city:"dehradun"
    }
}

const shallow ={
    ...obj,
    address:{
        ...obj.address,
        city:"delhi"
    }
}