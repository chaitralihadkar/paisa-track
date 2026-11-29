import { useNavigate } from 'react-router-dom';

const SignUpSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className=" w-screen h-screen flex flex-col justify-center items-center">
      {/* main div containing everything : inner divs */}
      <div className="flex flex-col items-center text-sm md:text-base xl:text-lg gap-2 md:gap-3 border-2 border-blue-900 rounded-xl bg-blue-50 m-2 py-2">
        <img src="src/assets/check.png"
            alt="Add"
            className="w-6 sm:w-7 md:w-8 lg:w-9 xl:w-10 2xl:w-11 rounded-full" />
        <h1 className="font-bold text-blue-950 text-base md:text-xl px-3">Sign-up Successful</h1>
        <p className="px-3">Congratulations, your account has been successfully created.</p>

        <button onClick={()=> navigate('/login')} className="w-fit rounded-xl px-2 bg-blue-100 border-2 border-blue-600 text-blue-600 my-2">Continue</button>
      </div>
    </div>
  );
}

export default SignUpSuccess
