import { useAuth } from "../../hooks/useAuth";

function Dashboard() {

    const { user } = useAuth();

    return (

        <div>

            <h1>Dashboard</h1>

            <pre>

                {JSON.stringify(user, null, 2)}

            </pre>

        </div>

    );

}

export default Dashboard;