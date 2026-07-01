// BooksHeader Component
// This component displays the header section with title, description, and category pills

interface BooksHeaderProps {
  title: string;
  description: string;
  categories: string[];
}

function BooksHeader(props: BooksHeaderProps) {
  return (
    <div className="border-2 border-black p-8 mb-8">
      {/* Main Title */}
      <h1 className="text-4xl font-bold text-black mb-4">
        {props.title}
      </h1>
      
      {/* Description */}
      <p className="text-lg text-black mb-6">
        {props.description}
      </p>
      
      {/* Category Pills */}
      <div className="flex gap-3 flex-wrap">
        {props.categories.map((category, index) => (
          <span 
            key={index}
            className="border border-black text-black px-5 py-2 text-sm font-medium"
          >
            {category}
          </span>
        ))}
      </div>
    </div>
  );
}

// Export the component so it can be used in other files
export default BooksHeader;
