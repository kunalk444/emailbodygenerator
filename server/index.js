const express=require("express");
const {Groq}= require("groq-sdk");
const app=express();
require("dotenv").config();
const cors = require("cors");

const groq = new Groq({apiKey:process.env.GROQ_API});

app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
}));

app.post("/getemailbody",async(req,res)=>{
    const {type,role,subject,name}=req.body;
    const ans = await handleEmailBodyGenRequest(type,role,subject,name);
    if(ans.length===0)return res.json({success:false});
    return res.json({success:true,emailBody:ans});
})

const handleEmailBodyGenRequest=async(type,role,subject,name)=>{
    let temp,topp;
    if(type==="Formal")temp=0.3,topp=0.6;
    else if(type=="Friendly")temp=0.5,topp=0.8;
    else temp=0.9,topp=0.9;

    const prompt =
    `You are an ${role}
     Name:${name}
     tone:${type}
     length:"medium"
     Subject:${subject}
     Structure:
        1)Greeting
        2)Opening Sentence
        3)Main Message
        4)Closing line

     Guidelines:
        1)Use natural and human-like language.
        2)Follow the structure strictly.
        3)Do not add anything outside the structure.
        4)Follow the chosen tone strictly.
        5)Dont include special characters such as '*' etc.
        6)Dont include the Structure Parameter Names Explicitly.
        7)Dont go out of context,use only whats provided in Subject.
    `;
    

    async function getGroqChatCompletion() {
            return groq.chat.completions.create({
            messages:[{role:"system",content:prompt},{role:'user',content:"generate it now!"}],
            model: "openai/gpt-oss-20b", 
            temperature:temp,
            top_p:topp,
        });
    }
    const res=await getGroqChatCompletion();
    return res.choices[0]?.message?.content;
}

app.listen(5001,()=>{
    console.log("listening");
})
