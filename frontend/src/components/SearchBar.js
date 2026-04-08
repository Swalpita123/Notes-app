export default function SearchBar ({ onSearch }){
  return (
   <div className="w-full flex justify-center my-4">
     <input
     type="text"
    placeholder="Search notes..."
    onChange={(e) => onSearch(e.target.value)}
    className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
    />
   </div>
  );
}