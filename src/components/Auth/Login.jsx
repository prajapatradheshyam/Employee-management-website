import React, { useState } from 'react'

const Login = ({handleLogin}) => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("")

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email,password)
    setEmail("");
    setPassword("");
  
  }

  return (
    <div className="h-screen w-full flex items-center justify-center bg-cover bg-center" style={{backgroundImage: "url('/img1.jpg')"}}>
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl flex flex-col items-center">
        <h1 className="text-5xl font-bold mb-10 bg-gradient-to-r from-[#fc6e6e] to-[#ffbaba] bg-clip-text text-transparent">
          Welcome Back
        </h1>

        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col w-80 gap-6 items-center">
          <input
            required
            className="w-full h-14 px-6 bg-white/10 border border-white/20 rounded-2xl outline-none text-white placeholder-white/50 focus:bg-white/20 focus:border-[#fc6e6e] transition-all"
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />

          <input
            required
            className="w-full h-14 px-6 bg-white/10 border border-white/20 rounded-2xl outline-none text-white placeholder-white/50 focus:bg-white/20 focus:border-[#fc6e6e] transition-all"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>{
              setPassword(e.target.value)

            }}
          />

          <button className="w-full h-14 bg-linear-to-r from-[#fc6e6e] to-[#ff4b4b] text-white font-bold text-lg rounded-2xl shadow-lg hover:brightness-110 active:scale-95 cursor-pointer transition-all mt-4">
            Login Now
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login
