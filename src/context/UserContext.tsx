import {createContext, type ReactNode, useContext, useState} from "react";


export interface User{
    name: string
    role: 'user' | 'admin'
}

interface UserContextType{
    user: User | null
    setUser: (user: User) => void
    logout: () => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export const UserProvider = ({ children }: {children: ReactNode}) => {
    const [user, setUser] = useState<User | null>(null)

    const logout = () => setUser(null)

    const value = {user, setUser, logout}

    return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useUser must be used within a UserProvider");
    }
    return context;
};