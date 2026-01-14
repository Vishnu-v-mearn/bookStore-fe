import { faFacebook, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons/faXTwitter";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Dropdown, DropdownItem } from "flowbite-react";
import { authContext } from "../context/AuthContext";



const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate()

  const {removeToken} = useContext(authContext)


  useEffect(() => {
    let token = localStorage.getItem("token");

    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const onLogoutClick =()=>{
    removeToken()
    // localStorage.clear()
    navigate("/")
  }

  return (
    <>
      <div className="flex justify-between items-center bg-amber-900">
        <img
          className="w-25"
          src="https://png.pngtree.com/png-vector/20240515/ourlarge/pngtree-an-open-book-logo-png-image_12467718.png"
          alt=""
        />

        <h1 className="text-3xl ml-140 font-bold text-cyan-50">Took Book</h1>

        <div></div>
        <span className="ml-100  text-cyan-50">
          <FontAwesomeIcon icon={faInstagram} />
        </span>
        <span className=" text-cyan-50">
          <FontAwesomeIcon icon={faXTwitter} />
        </span>
        <span className=" text-cyan-50">
          <FontAwesomeIcon icon={faFacebook} />
        </span>

        {isLoggedIn ? (
          <div><Dropdown label={
            <div>
              <img className="w-10 rounded-2xl" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4YreOWfDX3kK-QLAbAL4ufCPc84ol2MA8Xg&s" alt="" />
            </div>
          } dismissOnClick={false}>
      <div className="p-2" >
        <Link className="text-black" to={'/profile'} >Profile page</Link>
      <div>
        <button className="text-black cursor-pointer" onClick={onLogoutClick}>Logout</button>
      </div>
      </div>
    </Dropdown></div>
        ) : (
          <Link to={"/login"}>
            <button className="border rounded-3xl bg-blue-300 hover:text-white me-2 p-3 font-bold">
              login
            </button>
          </Link>
        )}
      </div>
    </>
  );
};

export default Header;
