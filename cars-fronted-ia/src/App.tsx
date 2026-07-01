import BooksHeader from './components/BooksHeader';
import BookCard from './components/BookCard';

function App() {
  // Sample data - this must be dynamic using the API
  const bookCategories = ['Fiction', 'Non-Fiction', 'Science'];

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Books Header Section */}
        <BooksHeader 
          title="Main Title Goes Here"
          description="Description goes here"
          categories={bookCategories}
        />

        {/* Books Cards Section */}
        <div>
          <h2 className="text-3xl font-bold text-black mb-6">Available Books</h2>
          
          {/* Grid layout for book cards */}
          <div className="grid grid-cols-1 gap-6">
            
              <BookCard 
                key="1"
                title="Title of the Book"
                description="Description of the book goes here. It can be a brief summary or an excerpt from the book."
                category="Fiction"
              />
           
          </div>
        </div>
        
      </div>
    </div>
  );
}

export default App;