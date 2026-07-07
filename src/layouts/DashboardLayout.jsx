import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
function DashboardLayout({children}){
    return(
        <div>
            <Navbar/>
            <div
                style={{display:"flex",}}
            >
                <Sidebar/>
                <div style={{
                    flex: 1,
                    padding: "20px",
                    }}
                >
                    {children}
                </div>
            </div>
        </div>
    );
}
export default DashboardLayout;