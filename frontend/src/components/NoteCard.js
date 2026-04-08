export default function NoteCard({ note, onDelete})
{
  return (
    <div className="bg-white p-4 rounded-lg shadow">
     <h3 className="text-lg font-semibold mb-2">{note.title}</h3>
     <p className="text-gray-600 mb-3">{note.content}</p>
     <div className="flex flex-wrap gap-2 mb-3">
      {note.tags.map((tag, index) => (
        <span key={index} className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-sm">
          {tag}
        </span>
      ))}
     </div>
     <button onClick={() => onDelete(note._id)}
     className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
      >
      Delete
     </button>
    </div>
  )
}