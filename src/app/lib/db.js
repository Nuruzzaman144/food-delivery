// const {username,password} =process.env
// export const connectionStr = "mongodb+srv://`${username}`:"+password+"@cluster0.eepnyoq.mongodb.net/resto-app?retryWrites=true&w=majority&appName=Cluster0";

const { username, password } = process.env;

// যদি password এ special character থাকে যেমন @, #, %, তাহলে encode করতে হবে
const safePassword = encodeURIComponent(password);

export const connectionStr ="mongodb+srv://nuruzz563:nuruzz1234@cluster0.jdr5s7k.mongodb.net/restoapp?retryWrites=true&w=majority&appName=Cluster0"






// const username = process.env.username;
// const password = encodeURIComponent(process.env.password); // special char safe





// export const connectionStr="mongodb+srv://"+username+":"+password+"@cluster0.of8aszh.mongodb.net/resto-app?retryWrites=true&w=majority&appName=Cluster0"


// export const connectionStr="mongodb+srv://"+username+":"+password+"@cluster0.eepnyoq.mongodb.net/resto-app?retryWrites=true&w=majority&appName=Cluster0"