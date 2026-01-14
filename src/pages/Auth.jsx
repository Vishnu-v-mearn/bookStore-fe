import React, { useContext, useState } from "react";
import { FaUser } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { googleLoginAPI, loginUser, registerUser } from "../services/allApi";
import { toast } from "react-toastify";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { authContext } from "../context/AuthContext";

//usenavigate returns a function that lets you navigate programmatically in the browser in response to user interactions or effects

const Auth = ({ insideRegister }) => {
  const navigate = useNavigate();

  const {saveToken} = useContext(authContext)

  const [userData, setUserData] = useState({
    userName: "",
    password: "",
    email: "",
  });

  const onRegisterClick = async () => {
    try {
      if (
        userData.userName == "" ||
        userData.password == "" ||
        userData.email == ""
      ) {
        toast.error("Please fill the form");
      } else {
        let apiResponse = await registerUser(userData);
        if (apiResponse.status == 201) {
          toast.success("Successfully registered");
          navigate("/login");
        } else {
          toast.error(apiResponse.response.data.message);
        }
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  const onLoginClick = async () => {
    try {
      let reqBody = {
        email: userData.email,
        password: userData.password,
      };

      let apiResponse = await loginUser(reqBody);

      if (apiResponse.status == 200) {
        toast.success("Login success");

        saveToken(apiResponse.data.token)
        // localStorage.setItem("token", apiResponse.data.token);


        if(apiResponse.data.existingUser.userType=='admin'){
          navigate('/admin-home')
        }else{
           navigate("/");
        }


        
        
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
  };

const decodeFn = async (Credentials)=>{
  console.log(Credentials)

  let decodedData = jwtDecode(Credentials.credential)
  console.log(decodedData)

  let payload ={
    userName : decodedData.name,
    email : decodedData.email,
    proPic : decodedData.picture
  }

  let apiResponse = await googleLoginAPI(payload)
  if(apiResponse.status==200 || apiResponse.status==201 ){
    toast.success(apiResponse.data.message)
    saveToken(apiResponse.data.token)
    // localStorage.setItem('token',apiResponse.data.token)
    navigate('/')
  }else{
    toast.error(apiResponse.response.data.message)
  }
}



  return (
    <div id="lbg">
      <div className="h-screen" id="login">
        <div className="flex items-center justify-center h-170">
          <div className="backdrop-blur-md bg-white/30 p-8 rounded-2xl shadow-lg w-100">
            <FaUser className="ms-40" />
            <h2 className="text-2xl font-semibold mb-6 text-center mt-3">
              {" "}
              {insideRegister ? "Register" : "Login"}
            </h2>

            {insideRegister && (
              <input
                onChange={(e) =>
                  setUserData({ ...userData, userName: e.target.value })
                }
                type="userName"
                placeholder="User Name"
                className="w-full p-2 mb-4 border rounded-md focus:outline-none"
              />
            )}

            <input
              onChange={(e) =>
                setUserData({ ...userData, email: e.target.value })
              }
              type="email"
              placeholder="Email ID"
              className="w-full p-2 mb-4 border rounded-md focus:outline-none"
            />

            <input
              onChange={(e) =>
                setUserData({ ...userData, password: e.target.value })
              }
              type="password"
              placeholder="Password"
              className="w-full p-2 border rounded-md focus:outline-none"
            />
            <div className="flex items-center">
              <p className="text-xs">*Never share your password with orthers</p>
              <a className="text-xs ms-7 underline" href="">
                forget password
              </a>
            </div>
            {insideRegister ? (
              <button
                onClick={onRegisterClick}
                className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition mt-5"
              >
                Register
              </button>
            ) : (
              
              <button
                onClick={onLoginClick}
                className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition mt-5"
              >
                Login
              </button>
            )}

            <p className="w-full mt-2">
              --------------------------Or-----------------------
            </p>

            <GoogleLogin
              onSuccess={(credentialResponse) => {
                decodeFn(credentialResponse)

              }}
              onError={() => {
                console.log("Login Failed");
              }}
            />

            {insideRegister ? (
              <h1 className="text-center mt-5">
                Already an Existing User?
                <button>
                  <Link to="/login" className="hover:text-blue-900 ml-5">
                    login
                  </Link>
                </button>
              </h1>
            ) : (
              <h1 className="text-center mt-5">
                Are you a New User?
                <button>
                  <Link to="/register" className="hover:text-blue-900 ml-5">
                    Register
                  </Link>
                </button>
              </h1>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
