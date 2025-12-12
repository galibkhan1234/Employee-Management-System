
import useAuth from '../../context/useAuth';

const Header = ({ Data }) => {
  const { logout, loggedUser } = useAuth();
  const user = Data ?? loggedUser;

  return (
    <div className="flex items-center justify-between w-full p-4 text-white">
      <h1 className="text-xl">
        Hello,Mr<br />
        <span className="text-2xl font-bold">{user?.name || 'Admin'} 👋</span>
      </h1>

      <button
        onClick={() => { try { localStorage.removeItem('loggedInUser'); } catch (e) {} ; logout(); }}
        className="bg-red-600 px-4 py-2 rounded-xl hover:bg-red-800 transition"
      >
        Logout
      </button>
    </div>
  );
};

export default Header;
