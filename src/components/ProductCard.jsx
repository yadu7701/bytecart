// src/components/ProductCard.jsx
function ProductCard({ product }) {
    return (
      <div style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "16px",
        width: "200px",
        textAlign: "center",
        margin: "8px",
      }}>
        <img 
          src={product.thumbnail} 
          alt={product.title} 
          style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "4px" }} 
        />
        <h3 style={{ fontSize: "16px", margin: "8px 0" }}>{product.title}</h3>
        <p style={{ fontWeight: "bold" }}>${product.price}</p>
      </div>
    );
  }
  
  export default ProductCard;
  