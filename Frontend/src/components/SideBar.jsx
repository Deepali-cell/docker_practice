const SideBar = ({ users }) => {
  return (
    <div className="h-full bg-amber-50 rounded-xl p-4">
      <div className="p-3">
        <h2 className="mb-2 font-semibold">Active Users</h2>
        {users?.length === 0 && (
          <p className="text-gray-400">No users connected</p>
        )}
        {users?.length > 0 &&
          users.map((user, index) => (
            <div
              key={index}
              className="bg-gray-800 p-2 rounded mb-1 text-white"
            >
              {user.name}
            </div>
          ))}
      </div>
    </div>
  );
};

export default SideBar;
