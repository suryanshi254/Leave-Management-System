function StatCard({title, value}){
    return(
        <div
        style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "20px",
        width: "200px",
        textAlign: "center",
        backgroundColor: "#fff",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      }}
      >
            <h3>{title}</h3>
            <h3>{value}</h3>
        </div>
    );
}
export default StatCard;