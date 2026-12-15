const userModel = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Frontend (Vercel) and backend (Render) live on different sites, so the auth
// cookie must be SameSite=None; Secure to be sent on cross-site requests.
const isProd = process.env.NODE_ENV === 'production';
const cookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    path: '/',
};


// POST : REGISTER:-

const registerUser = async (req , res) =>{

    const {email , fullName:{firstName , lastName} , password} = req.body;

    const isUserAlreadyExists = await userModel.findOne({email});

    if(isUserAlreadyExists){
        return res.status(400).json({
            message:"User Already Exists."
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        email,
        fullName:{firstName , lastName},
        password:hashedPassword,
    })

    const token = jwt.sign({
        id: user._id
    },process.env.JWT_SECRET_KEY)

    res.cookie("token" , token,{
        ...cookieOptions,
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000),  // 1 days
    });

    res.status(201).json({
        message:"User Register Successfully.",
        user:{
            email,
            fullName:{firstName , lastName}
        }
    })
}

// POST : LOGIN:-

const loginUser = async (req , res) =>{
    const {email , password} = req.body;

    const user = await userModel.findOne({email});

    if(!user){
        return res.status(400).json({
            message:"Invalid Email."
        })
    }

    const decodePassword = await bcrypt.compare(password , user.password);

    if(!decodePassword){
        return res.status(400).json({
            message:"Invalid Email or Password."
        })
    }

    const token = jwt.sign({
        id: user._id,
        email: user.email
    },process.env.JWT_SECRET_KEY);

    res.cookie("token" , token,{
        ...cookieOptions,
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000),  // 1 days
    });

    res.status(200).json({
        message:"User Logged In.",
        user:{
            email,
            fullName:user.fullName
        }
    })
}

// GET : LOGOUT:-

const logoutUser = async (req , res) =>{
    res.clearCookie("token", cookieOptions);
    res.status(200).json({
        message:"User Logged Out Successfully."
    })
}

const currentUser = async (req, res) =>{
    const token = req.cookies?.token;
    if(!token){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }

    let decoded;
    try {
        decoded = jwt.verify(token , process.env.JWT_SECRET_KEY);
    } catch (err) {
        return res.status(401).json({ message:"Unauthorized" });
    }

    const user = await userModel.findById(decoded.id).select('-password -__v');

    if(!user){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }
    res.status(200).json({
        message:"Current User Fetched Successfully.",
        user
    })
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    currentUser
}