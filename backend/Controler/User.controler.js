
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import cookieParser  from "cookie-parser"
import httpStatus from "http-status"
import User from "../Modules/User.model.js"

const userLogin = async (req , res)=> {
     let datas = req.body;
     if( !datas.email || !datas.password ){
         console.log("the info is missing ");
         return res.status(400).json({message : " Please provide correct INFO "})
     }

     try {
          const isUserExisting = await User.findOne({email : datas.email}) 
           if(!isUserExisting){
             console.log("the user Doesn't exist ");
             return res.status(httpStatus.NOT_FOUND).json({message  : "the user Doesn't exist !! please SignUp "})
           }

           const isTrue = await bcrypt.compare(datas.password , isUserExisting.password)
           if(isTrue)
           {
             let cookieToken = jwt.sign(
                {email : isUserExisting.email , username : isUserExisting.username} ,
                process.env.SECRET_KEY 
             );
             isUserExisting.token = cookieToken;
             await isUserExisting.save();

             res.cookie("token" , cookieToken , {
                 httpOnly : true ,
                 secure :false ,
                 sameSite : "Lax" 
             })

             return res.status(httpStatus.OK).json({message : "Successfully Logged In "});

           }else{
            return res.status(401).json({message : "Invalid Credentials "})
           }
        
     } catch (error) {
        res.status(400).json({message  : "Please try again Later !"})
     }
}

const userSignup = async (req , res)=> {
     console.log(1)
     let datas = req.body;
     if(!datas.username || !datas.email || !datas.password ){
         console.log("the info is missing ");
         return res.status(400).json({message : " Please provide correct INFO "})
     }

     try{
           const isUserExisting = await User.findOne({email : datas.email}) 
           if(isUserExisting){
             console.log("the user already existing ");
             return res.status(httpStatus.FOUND).json({message  : "user allready existing!! please Login "})
           }

           const hashPass = await bcrypt.hash(datas.password , 10);

           const newUser = User({
            username : datas.username ,
            email : datas.email ,
            password :hashPass
           })

           await newUser.save();

           return res.status(httpStatus.CREATED).json({message : "The user has been created ! "})

     }catch{ e => res.status(400).json({message : "please try again later "}) } 
    
    
    }

    export {userLogin , userSignup};