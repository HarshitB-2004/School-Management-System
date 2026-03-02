function Navbar() {
  return (
    <div className="bg-white shadow-sm px-6 h-16 flex items-center justify-between">
      <h1 className="text-xl font-semibold text-gray-700">
        Admin Dashboard
      </h1>

      <div className="text-gray-600">
        Welcome, Admin
      </div>
      <button
  onClick={() => {
    localStorage.removeItem("token");
    window.location.reload();
  }}
  className="bg-red-500 text-white px-3 py-1 rounded"
>
  Logout
</button>
    </div>
  );
}

export default Navbar;