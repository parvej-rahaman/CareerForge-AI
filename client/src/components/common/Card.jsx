
const Card = ({ children, className = "" }) => {
  return (
    <div
      className={`glass-card rounded-2xl p-6 transition-all duration-300 hover:border-purple-500/30 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
