import { useState } from "react";

const { VITE_URL } = import.meta.env;

export const useFetch = () => {
    const [isLoading, setIsLoading] = useState(false);

    const fetchData = async (query, options = {}) => {
        setIsLoading(true);
        try {
            const response = await fetch(VITE_URL + query, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.heathers
                },
                credentials: "include"
            });
            const data = await response.json();
            if (!response.ok) {
                throw data;
            }
            return data;
        } catch (error) {
            throw error;
        } finally {
            setIsLoading(false);
        }
    }

    const getProducts = async () => {
        return await fetchData('products', {
            method: 'GET'
        });
    }

    const createUser = async (name, email, password) => {
        return await fetchData('auth/new', {
            method: 'POST',
            body: JSON.stringify({ name, email, password })
        });
    }

    const loginUser = async (email, password) => {
        return await fetchData('auth', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
    }

    const logoutUser = async () => {
        return await fetchData('auth/logout', {
            method: 'POST'
        });
    }

    const getUserProfile = async () => {
        return await fetchData('auth/profile', {
            method: 'GET'
        });
    }

    return {
        isLoading,
        getProducts,
        createUser,
        loginUser,
        logoutUser,
        getUserProfile
    }
}