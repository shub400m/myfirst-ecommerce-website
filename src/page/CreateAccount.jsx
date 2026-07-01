export default function CreateAccount() {
    return (
      <div className="min-h-screen bg-[#0b0a1f] flex items-center justify-center px-4">
  
        <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8">
  
          <h1 className="text-3xl font-bold text-white text-center mb-8">
            Create Account
          </h1>
  
          <input
            type="text"
            placeholder="Full Name"
            className="w-full mb-4 p-3 rounded-xl bg-white/10 border border-white/20 text-white outline-none"
          />
  
          <input
            type="email"
            placeholder="Email"
            className="w-full mb-4 p-3 rounded-xl bg-white/10 border border-white/20 text-white outline-none"
          />
  
          <input
            type="password"
            placeholder="Password"
            className="w-full mb-6 p-3 rounded-xl bg-white/10 border border-white/20 text-white outline-none"
          />
  
          <button className="w-full bg-orange-400 hover:bg-orange-300 text-black font-semibold py-3 rounded-xl">
            Create Account
          </button>
  
        </div>
  
      </div>
    );
  }