// BookCard Component
// This component displays an individual book with title, description, and category

interface BookCardProps {
  title: string;
  description: string;
  category: string;
}

function BookCard(props: BookCardProps) {
  return (
    <div className="border border-black p-6">
      {/* Category Badge */}
      <span className="bg-black text-white text-xs font-semibold px-3 py-1 inline-block mb-3">
        {props.category}
      </span>
      
      {/* Book Title */}
      <h2 className="text-2xl font-bold text-black mb-3">
        {props.title}
      </h2>
      
      {/* Book Description */}
      <p className="text-black leading-relaxed">
        {props.description}
      </p>
    </div>
  );
}

// Export the component so it can be used in other files
export default BookCard;
