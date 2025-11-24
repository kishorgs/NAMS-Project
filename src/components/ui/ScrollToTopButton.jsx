

const ScrollToTopButton = ({ onClick, show }) => {
  if (!show) return null;

  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 bg-gradient-to-t from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 opacity-80 hover:opacity-100 hover:scale-110"
      aria-label="Scroll to top"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  );
};

export default ScrollToTopButton;