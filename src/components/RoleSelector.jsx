
const RoleSelector = ({ selectedRole, onSelectRole }) => {
  return (
    <div className="flex flex-row items-center justify-center py-1 px-2 rounded-sm bg-primary space-x-4 w-full">
      <button
        onClick={() => onSelectRole('ADMIN')}
        className={`py-2 px-4 w-full ${
          selectedRole === 'ADMIN'
            ? 'text-white button'
            : 'font-semibold'
        }`}
      >
        Admin
      </button>
      <button
        onClick={() => onSelectRole('STOCK_MANAGER')}
        className={`py-2 px-4 rounded-sm w-full ${
          selectedRole === 'STOCK_MANAGER'
            ? 'text-white button'
            : 'font-semibold'
        }`}
      >
        Stock Manager
      </button>
    </div>
  );
};

export default RoleSelector;
