import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="container p-4 mx-auto mt-10">
      <div className="max-w-2xl p-10 mx-auto text-center bg-white border border-gray-100 shadow-xl rounded-2xl">
        <h1 className="mb-6 text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
          Webinar Dashboard
        </h1>
        {user ? (
          <div className="space-y-4">
            <p className="text-2xl text-gray-700">
              Welcome back, <span className="font-bold text-blue-600">{user.name}</span>!
            </p>
            <p className="text-gray-500">You have successfully logged in</p>
            <div className="p-6 mt-8 border border-blue-100 bg-blue-50 rounded-xl">
              <h3 className="mb-2 text-lg font-semibold text-blue-800">Upcoming Session</h3>
              <p className="text-blue-800">"Mastering MERN Stack" - Today at 4:00 PM</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-xl text-gray-600">Please login to access the exclusive webinar content.</p>
            <div className="flex justify-center gap-4">
              <a href="/login" className="px-6 py-2 text-white transition bg-blue-600 rounded-lg hover:bg-blue-700">Login</a>
              <a href="/register" className="px-6 py-2 text-gray-800 transition bg-gray-200 rounded-lg hover:bg-gray-300">Register</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
