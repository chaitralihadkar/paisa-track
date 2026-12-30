import { useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import LoginSuccess from "../components/LoginSuccess";
import type { IUserCredentials } from "../components/Interfaces";

const Login = () => {
  const [userEmail, setUserEmail] = useState<string>("");
  const [userPassword, setUserPassword] = useState<string>("");

  const [errorMessage, setErrorMessage] = useState<string>("");
  const [enteredInvalidCredentials, setEnteredInvalidCredentials] =
    useState<boolean>(false);

  const [emptyInputFieldsMessage, setEmptyInputFieldMessage] =
    useState<string>("");
  const [anyEmptyInputFields, setAnyEmptyInputFields] =
    useState<boolean>(false);

  const [isLogin, setIsLogin] = useState<boolean>(false);

  const handleUserEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUserEmail(event.target.value);
    setAnyEmptyInputFields(false);
    setEnteredInvalidCredentials(false);
  };

  const handleUserPasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUserPassword(event.target.value);
    setAnyEmptyInputFields(false);
    setEnteredInvalidCredentials(false);
  };

  const handleSubmit = () => {

    //if key "userCredentials" exists, it returns saved string, else it uses string "[]", and then it converts string "[]" into empty array [] using JSON.parse
    const getUserCredentials: IUserCredentials[] = JSON.parse(
      localStorage.getItem("userCredentials") || "[]",
    );

    //if userCredentials key in local storage is empty (no data in userCredentials key in local storage)
    if (getUserCredentials.length === 0) {
      setEnteredInvalidCredentials(true);
      setErrorMessage("No accounts found. Please sign up first!");
    }

    //if localStorage is not empty
    else {
      getUserCredentials.map((userCredentials: IUserCredentials) => {
        //if there are any empty input fields (userEmail and userPassword)
        if (userEmail === "" || userPassword === "") {
          setAnyEmptyInputFields(true);
          setEmptyInputFieldMessage("All fields are required");
        }

        //if all input fields are provided
        else {
          // => check for valid email address - Email address verification
          //userEmail don't contain "@"
          if (!userEmail.includes("@")) {
            setEnteredInvalidCredentials(true);
            setErrorMessage("Your email address must contain an '@' symbol");
          }

          //userEmail contains "@"
          else {
            //if userEmail has less than 6 characters
            if (userEmail.length < 6) {
              setEnteredInvalidCredentials(true);
              setErrorMessage(
                "Your email address must contain atleast 6 characters",
              );
            }

            //if userEmail contains atleast 6 characters
            else {
              //if email includes spaces
              if (userEmail.includes(" ")) {
                setEnteredInvalidCredentials(true);
                setErrorMessage("Spaces are not allowed in an email address");
              }

              //if email don't include spaces
              else {

                // => check for valid password - Password verification
                //if password don't contain atleast 8 characters
                if (userPassword.length < 8) {
                  setEnteredInvalidCredentials(true);
                setErrorMessage("Your password must contain atleast 8 characters");
                } 
                //if password contains atleast 8 characters
                else {
                  //if valid credentials (email address and password) are entered, then it will show success message by setting setIsLogin to true
                if (
                  userEmail === userCredentials.userEmail &&
                  userPassword === userCredentials.userPassword
                ) {
                  setIsLogin(true);
                  
                } 
                // if credentials (email address and password) are not valid
                else {
                  //if credentials are invalid, it will display error message
                  setEnteredInvalidCredentials(true);
                  setErrorMessage("Invalid Login Credentials");
                }
                }
              }
            }
          }
        }
      });
    }
  };

  return (
    <div className=" w-screen h-screen flex flex-col items-center justify-center">
      {/* main div containing everything : inner divs */}
      <div className="flex flex-col gap-2 md:gap-3 items-center text-center justify-center border-2 border-blue-900 rounded-2xl bg-blue-50 m-2 py-5">
        <h1 className=" font-bold text-blue-950 px-2 text-xl md:text-3xl md:px-4">
          Sign in to continue to PaisaTrack
        </h1>
        <div className="flex flex-col items-center gap-2">
          {anyEmptyInputFields && (
            <div className="w-full flex flex-col">
              <div className="text-center border-2 border-red-600 bg-red-50 text-red-600 px-2 py-1 mx-2 rounded-sm text-sm">
                {emptyInputFieldsMessage}
              </div>
            </div>
          )}

          {enteredInvalidCredentials && (
            <div className="w-full flex flex-col">
              <div className="text-center border-2 border-red-600 bg-red-50 text-red-600 px-2 py-1 mx-2 rounded-sm text-sm">
                {errorMessage}
              </div>
            </div>
          )}

          <div className="flex flex-col">
            <label className="text-lg md:text-xl" htmlFor="email">
              Email address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={userEmail}
              placeholder="Enter your email address"
              onChange={handleUserEmailChange}
              className="text-center border-2 bg-blue-100 rounded-sm px-2 mx-2 md:text-xl"
            />
          </div>

          <div className="flex flex-col">
            {/* add toggle function to hide and unhide password */}

            <label className="text-lg md:text-xl" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={userPassword}
              placeholder="Enter your password"
              onChange={handleUserPasswordChange}
              className="text-center border-2 bg-blue-100 rounded-sm px-2 mx-2 md:text-xl"
            />
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="rounded-xl px-2 bg-blue-900 text-white text-base my-2 md:text-xl"
        >
          Sign in
        </button>

        <div className="text-base md:text-lg">
          No Account?{" "}
          <Link to={"/sign-up"} className="underline text-blue-700">
            Sign Up
          </Link>
        </div>

        {isLogin && (
          <div className="fixed bg-black/50">
            <LoginSuccess/>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
