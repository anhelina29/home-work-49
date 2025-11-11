import { useEffect, useState } from "react";
import axios from 'axios'

interface User {
    name: string;
    email: string;
}

export const UserProfile = () => {
    const [user, setUser] = useState<User | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get<User>('https://jsonplaceholder.typicode.com/users/1');
                setUser(response.data);
            }
            catch (error: any) {
                setError(error.message);
                console.log(error);
            }
            finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }
    if (error) {
        return <div>{error}</div>
    }

    return (
        <div>
            <p>Name: {user?.name}</p>
            <p>Email: {user?.email}</p>
        </div>
    )
}

