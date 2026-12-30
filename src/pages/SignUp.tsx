import { useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import SignUpSuccess from "../components/SignUpSuccess";
import type { IUserCredentials } from "../components/Interfaces";

const SignUp = () => {

  const [userName, setUserName] = useState<string>("");
  const [userEmail, setUserEmail] = useState<string>("");
  const [userPassword, setUserPassword] = useState<string>("");
  const [confirmUserPassword, setConfirmUserPassword] = useState<string>("");

  const [emptyInputFieldsMessage, setEmptyInputFieldMessage] =
    useState<string>("");
  const [anyEmptyInputFields, setAnyEmptyInputFields] =
    useState<boolean>(false);

  const [errorMessage, setErrorMessage] = useState<string>("");
  const [enteredInvalidCredentials, setEnteredInvalidCredentials] =
    useState<boolean>(false);

  const [isSignUp, setIsSignUp] = useState<boolean>(false);

  //if key "userCredentials" exists, it returns saved string, else it uses string "[]", and then it converts string "[]" into empty array [] using JSON.parse
  const [userCredentials, setUserCredentials] = useState<IUserCredentials[]>(() => {
    return JSON.parse(localStorage.getItem("userCredentials") || "[]");
  });

  const handleUserNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUserName(event.target.value);
    setAnyEmptyInputFields(false);
    setEnteredInvalidCredentials(false);
  };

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

  const handleConfirmUserPasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
    setConfirmUserPassword(event.target.value);
    setAnyEmptyInputFields(false);
    setEnteredInvalidCredentials(false);
  };

  const handleSubmit = () => {
    //If input fields are kept empty
    if (
      userName === "" ||
      userEmail === "" ||
      userPassword === "" ||
      confirmUserPassword === ""
    ) {
      setAnyEmptyInputFields(true);
      setEmptyInputFieldMessage("All fields are required");
    }
    //if all input fields are provided
    else {
      // => check for valid password - Password verification
      //if userPassword and confirmPassword don't match
      if (userPassword !== confirmUserPassword) {
        setEnteredInvalidCredentials(true);
        setErrorMessage("Passwords do not match");
      }
      //if userPassword and confirmPassword match
      else {
        //if userPassword is less than 8 characters
        if (userPassword.length < 8) {
          setEnteredInvalidCredentials(true);
          setErrorMessage("Passwords should be at least 8 characters long");
        }
        //if userPassword is at least 8 characters long
        else {
          // => check for valid email address - Email address verification
          //userEmail don't contain "@"
          if (!userEmail.includes("@")) {
            setEnteredInvalidCredentials(true);
            setErrorMessage("Your email address must contain an '@' symbol");
          }
          //userEmail contains "@"
          else {
            //if email includes spaces
            if (userEmail.includes(" ")) {
              setEnteredInvalidCredentials(true);
              setErrorMessage("Spaces are not allowed in an email address");
            }
            //if email don't include spaces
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
                // => check for valid username - userName verification
                //if userName has less than 6 characters
                if (userName.length < 6) {
                  setEnteredInvalidCredentials(true);
                  setErrorMessage(
                    "Your username must contain atleast 6 characters",
                  );
                }
                //if userName contains atleast 6 characters
                else {
                  //FINALLY => when valid credentials are provided
                  //New User Credential : new credential data entered by user
                  const newUserCredential = {
                    id: uuidv4(),
                    userName,
                    userEmail,
                    userPassword,
                    confirmUserPassword,
                  };

                  //copies existing users from userCredentials and add new credential entered by user (newUserCredential) at end and stores in updatedCredentials
                  const updatedCredentials = [
                    ...userCredentials,
                    newUserCredential,
                  ];

                  //updates react state using setUserCredentials so UI can re-render updated data (updatedCredentials)
                  setUserCredentials(updatedCredentials);

                  //stringifies and saves updated array (updatedCredentials) permanently in browser's localStorage key named "userCredentials" until removed
                  localStorage.setItem(
                    "userCredentials",
                    JSON.stringify(updatedCredentials),
                  );

                  //setIsSignUp is true to display success message using signUpSuccess component
                  setIsSignUp(true);
                }
              }
            }
          }
        }
      }
    }
  };

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center">
      {/* main div containing everything : inner divs */}
      <div className="flex flex-col gap-2 md:gap-3 items-center text-center justify-center border-2 border-blue-900 rounded-2xl bg-blue-50 m-2 py-5">
        <h1 className="text-xl font-bold text-blue-950 px-2 md:text-3xl md:px-4">
          Create a account to track your{" "}
          <span className="uppercase">paisa</span> easily
        </h1>
        <div className="flex flex-col items-center gap-2">
          {anyEmptyInputFields && (
            <div className="w-full flex flex-col">
              <div className="text-center border-2 border-red-600 bg-red-50 text-red-600 px-2 py-1 mx-2 rounded-sm text-sm">
                {emptyInputFieldsMessage}
              </div>
            </div>
          )}

          <div className="flex flex-col">
            <label className="text-lg md:text-xl" htmlFor="username">
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={userName}
              placeholder="Enter your name"
              onChange={handleUserNameChange}
              className="text-center border-2 bg-blue-100 rounded-sm px-2 mx-2 md:text-xl"
            />
          </div>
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

          <div className="flex flex-col">
            {/* add toggle function to hide and unhide password */}

            <label className="text-lg md:text-xl" htmlFor="confirmPassword">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={confirmUserPassword}
              placeholder="Enter your password again"
              onChange={handleConfirmUserPasswordChange}
              className="text-center border-2 bg-blue-100 rounded-sm px-2 mx-2 md:text-xl"
            />
          </div>

          {enteredInvalidCredentials && (
            <div className="w-full flex flex-col mt-2">
              <div className="text-center border-2 border-red-600 bg-red-50 text-red-600 px-2 py-1 mx-2 rounded-sm text-sm">
                {errorMessage}
              </div>
            </div>
          )}
        </div>

        <button
          onClick={handleSubmit}
          className="rounded-xl px-2 bg-blue-900 text-white text-base my-2 md:text-xl"
        >
          Sign up
        </button>

        <div className="text-base md:text-lg">
          Already have an account?{" "}
          <Link to={"/login"} className="underline text-blue-700">
            Login
          </Link>
        </div>

        {isSignUp && (
          <div className="fixed bg-black/50">
            <SignUpSuccess/>
          </div>
        )}
      </div>
    </div>
  );
};

export default SignUp;
