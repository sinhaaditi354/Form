import { useState } from "react";
import axios from "axios";

function Form() {
  // State Variables
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  // Handle Image Selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {

  e.preventDefault();


  if (!name || !email || !password || !phone || !image) {

    alert("Please fill all the fields.");

    return;

  }


  try {

    const formData = new FormData();


    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("phone", phone);

    // IMPORTANT: same name as upload.single("image")
    formData.append("image", image);



    const response = await axios.post(

      "http://localhost:5000/api/users/register",

      formData,

      {
        headers:{
          "Content-Type":"multipart/form-data"
        }
      }

    );



    console.log(response.data);


    alert("Registration Successful 🎉");



    // Clear form

    setName("");
    setEmail("");
    setPassword("");
    setPhone("");
    setImage(null);
    setPreview("");



  }
  catch(error){

    console.log("FULL ERROR:", error);

    if(error.response){

        console.log("SERVER RESPONSE:", error.response.data);

        alert(error.response.data.message);

    }
    else if(error.request){

        console.log("NO RESPONSE FROM SERVER");

        alert("Backend is not responding");

    }
    else{

        console.log("REQUEST ERROR:", error.message);

        alert(error.message);

    }

}

};

  return (
    <div className="container">
      <div className="form-card">
        <h1>Registration Form</h1>
        <p>Please fill in your details</p>

        {/* IMPORTANT: Connected handleSubmit here */}
        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="input-group">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Email */}
          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Phone */}
          <div className="input-group">
            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          {/* Image Upload */}
          <div className="input-group">
            <label>Upload Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required
            />

            {/* Image Preview */}
            {preview && (
              <div className="preview-container">
                <img
                  src={preview}
                  alt="Preview"
                  className="preview-image"
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button type="submit">
            Register
          </button>

        </form>
      </div>
    </div>
  );
}

export default Form;