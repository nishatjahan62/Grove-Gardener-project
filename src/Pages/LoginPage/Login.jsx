import React from 'react';
import { Link} from 'react-router';

const Login = () => {
    return (
        <div className='flex justify-center items-center min-h-screen font-[lora]'>
             <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto  border-green-500 border">
                <div className=''>
                 <div className="text-center font-semibold text-lg font-[poppins] pt-5 ">
            <h2 className="text-black text-xl">Welcome back</h2>
            <h3 className="text-green-700 text-2xl font-[lora]">Login your account </h3>
          </div>
      <div className="card-body">
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="w-40 mx-auto">
            <div  class="relative rounded py-2 overflow-hidden group bg-green-500  hover:bg-gradient-to-r hover:from-green-500 hover:to-green-400 text-white hover:ring-2 hover:ring-offset-2 hover:ring-green-400 transition-all ease-out duration-300">
    <span class="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>
    <span class="relative text-xl font-bold">Login</span>
</div>
          </button>
        </fieldset>
         <div className="font-semibold text-lg text-center pt-2 ">
                <p>
                  Don't have an account? 
                   <Link
                    to="/auth/register"
                     className="font-bold text-green-700 link link-hover px-1"
                  >
                    Register
                  </Link>
                </p>
              </div></div>
      </div>
    </div>
        </div>
    );
};

export default Login;