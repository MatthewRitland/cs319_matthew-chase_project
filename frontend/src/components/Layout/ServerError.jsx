const ServerError = () => {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center py-4 px-4">
      <h1 className="text-5xl font-extrabold text-red-400 mb-8 tracking-wide">
        500
      </h1>

      <p className="text-gray-700 mt-2 mb-5 text-center max-w-md">
        Oops! - something broke on our end. The compendium is currently
        unreachable.
      </p>

      <p className="text-sm text-gray-500 mt-1 font-mono">
        {"\{/* server encountered an unexpected error */\}"}
      </p>

      <a
        href="/"
        className="mt-6 px-5 py-2 bg-violet-500 text-white rounded-md shadow hover:bg-violet-600"
      >
        Return Home
      </a>
    </div>
  );
};

export default ServerError;
