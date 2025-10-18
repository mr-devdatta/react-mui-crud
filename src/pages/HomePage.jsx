import Body from "../components/layout/Body/Body";
import Footer from "../components/layout/Footer/Footer";
import Header from "../components/layout/Header/Header";
import NavigationBar from "../components/layout/Sidebar/NavigationBar";
import EmployeeForm from "../features/employee/pages/EmployeeForm";

export default function HomePage() {
    return (
        <>
            <div className="min-h-screen flex">
                <NavigationBar />
                <main className="flex-1 flex flex-col">
                    <Header />
                    <Body>
                        <EmployeeForm />
                    </Body>
                    <Footer />
                </main>
            </div>
        </>
    );
}
