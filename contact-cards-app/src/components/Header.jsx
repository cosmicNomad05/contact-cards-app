const Header = () => {
  return (
    <header className="bg-linear-to-r from-indigo-600 to-violet-600 text-white py-8 px-6 shadow-lg">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-bold tracking-tight">Contact Cards</h1>
        <p className="mt-2 text-indigo-200 text-base">
          Add new contacts and manage your address book
        </p>
      </div>
    </header>
  );
};

export default Header;