const express = require("express");
const router = express.Router();

const User = require("../models/User");

const upload = require("../middleware/upload");
const cloudinary = require("../config/cloudinary");


// Register User with Image Upload
router.post(
    "/register",
    upload.single("image"),
    async (req, res) => {
        console.log("BODY:", req.body);
        console.log("FILE:", req.file);

    try {

        const {
            name,
            email,
            password,
            phone
        } = req.body;


        // Check existing user
        const existingUser = await User.findOne({ email });


        if(existingUser){

            return res.status(400).json({
                message:"User already exists"
            });

        }


        let imageUrl = "";


        // Upload image to Cloudinary
        if(req.file){

            const result = await new Promise((resolve, reject)=>{

                cloudinary.uploader.upload_stream(
                    {
                        folder:"registration_forms"
                    },

                    (error,result)=>{

                        if(error){
                            reject(error);
                        }

                        else{
                            resolve(result);
                        }

                    }

                ).end(req.file.buffer);

            });


            imageUrl = result.secure_url;

        }



        // Create user

        const newUser = new User({

            name,
            email,
            password,
            phone,
            imageUrl

        });



        await newUser.save();



        res.status(201).json({

            message:"User registered successfully",

            user:newUser

        });



    }
    catch(error){

        console.log(error);

        res.status(500).json({

            message:"Server Error",

            error:error.message

        });

    }

});


module.exports = router;